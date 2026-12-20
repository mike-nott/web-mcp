// Compile the Worker sources first with the project's own TypeScript compiler.
const test = require('node:test');
const assert = require('node:assert/strict');
const { detectCapabilities } = require('../.wrangler/test/capabilities');
const { xSearch, xThread } = require('../.wrangler/test/providers/x');

const query = { query: 'from:example', time: 'all', sort: 'new', limit: 1 };
const post = { id: '1', text: 'first', author: { userName: 'example' } };

test('the Worker advertises X only with a configured key and still checks the call cap', async t => {
	const env = { BLIPBIRD_API_KEY: ' ', X_DAILY_CALL_LIMIT: '1', KV: { get: async () => '1' } };
	const upstream = t.mock.method(global, 'fetch', async () => Response.json({}));
	assert.equal(detectCapabilities(env).x, false);
	env.BLIPBIRD_API_KEY = 'new';
	assert.equal(detectCapabilities(env).x, true);
	await assert.rejects(xSearch(env, query), /budget/);
	assert.equal(upstream.mock.callCount(), 0);
});

test('search and both thread reads stay on the selected host', async t => {
	const env = { BLIPBIRD_API_KEY: 'new', TWITTERAPI_IO_KEY: 'old', X_DAILY_CALL_LIMIT: '0' };
	const upstream = t.mock.method(global, 'fetch', async () => Response.json({ tweets: [post] }));
	assert.equal((await xSearch(env, query))[0].text, 'first');
	const thread = await xThread(env, { id: '1', sort: 'new', limit: 1 });
	assert.equal(thread.replies.length, 1);
	assert.deepEqual(upstream.mock.calls.map(({ arguments: [url] }) => new URL(url).pathname),
		['/twitter/tweet/advanced_search', '/twitter/tweets', '/twitter/tweet/replies']);
	for (const { arguments: [url, init] } of upstream.mock.calls) {
		assert.equal(new URL(url).origin, 'https://api.blipbird.com');
		assert.equal(init.headers['x-api-key'], 'new');
		assert.equal(init.redirect, 'error');
	}
});

test('legacy key never leaves its host and a failed search is not replayed', async t => {
	const upstream = t.mock.method(global, 'fetch', async () => new Response('', { status: 410 }));
	await assert.rejects(xSearch({ TWITTERAPI_IO_KEY: 'old', X_DAILY_CALL_LIMIT: '0' }, query), /410/);
	assert.equal(upstream.mock.callCount(), 1);
	assert.equal(new URL(upstream.mock.calls[0].arguments[0]).host, 'api.twitterapi.io');
});
