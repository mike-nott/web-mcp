export interface Env {
	KV: KVNamespace;
	MCP_AUTH_TOKEN: string;
	REDDIT_CLIENT_ID: string;
	REDDIT_CLIENT_SECRET: string;
	TWITTERAPI_IO_KEY?: string;
	BLIPBIRD_API_KEY?: string;
	FIRECRAWL_API_KEY: string;
	YOUTUBE_API_KEY: string;
	SUPADATA_API_KEY: string;
	EXA_API_KEY: string;
	BRAVE_API_KEY: string;
	TAVILY_API_KEY: string;
	/** News search (web_search mode "news"). */
	CURRENTS_API_KEY: string;
	/** Podcast dialogue search and transcripts. */
	PARTICLE_API_KEY: string;
	/** Dedicated Discord account token; user-token path. */
	DISCORD_USER_TOKEN: string;
	/** "auto" (default, prefers Tavily), "tavily", or "brave". */
	KEYWORD_SEARCH_PROVIDER: string;
	REDDIT_USER_AGENT: string;
	X_DAILY_CALL_LIMIT: string;
	FIRECRAWL_DAILY_CALL_LIMIT: string;
	YOUTUBE_SEARCH_DAILY_LIMIT: string;
	SUPADATA_DAILY_LIMIT: string;
	EXA_DAILY_CALL_LIMIT: string;
	BRAVE_DAILY_CALL_LIMIT: string;
	TAVILY_DAILY_LIMIT: string;
	DISCORD_DAILY_CALL_LIMIT: string;
	CURRENTS_DAILY_LIMIT: string;
	PARTICLE_DAILY_LIMIT: string;
	/** Alexandria, counted in credits rather than calls. */
	ALEXANDRIA_DAILY_CREDIT_LIMIT: string;
	/** Shared secret the local companion presents to the relay DO. */
	/** The DiscordRelay Durable Object binding. */
	DISCORD_RELAY: DurableObjectNamespace;
}
