# Tavily Integration Overview

## What is Tavily?
Tavily is a search API designed for fast, high-signal web search. It provides structured search results that are easy to consume from code (e.g., summaries, links, and metadata), making it useful for LLM agents that need fresh information from the web.

## Why we use it here
- Give the chat agent a reliable web lookup tool alongside other utilities (like email sending).
- Fetch up-to-date answers the model does not know from its training data.
- Keep results structured so the agent can decide how to respond or which links to surface.

## Flow used in this project
1) Configure the Tavily client with your API key via the `TAVILY_KEY` environment variable.
2) Expose a `webSearch` tool that the LangChain agent can call. It accepts:
   - `query` (string): the search text.
   - `search_depth` (string): one of `basic`, `advanced`, `fast`, `ultra-fast` (defaults to `basic`).
3) Inside `webSearch`, we normalize the depth and invoke the Tavily SDK: `tvly.search(query, { search_depth })`.
4) The agent collects user input, sends messages to Mistral, and lets the model decide when to call `webSearch`. Results are logged and returned to the agent for response generation.

## Key files
- `services/webSearch.service.js`: wraps the Tavily SDK and validates `search_depth`.
- `index.js`: registers `webSearch` as a LangChain tool and wires it into the Mistral-powered chat loop.

## Usage notes
- Set `TAVILY_KEY` in your environment before running `npm start`.
- Valid `search_depth` values: `basic`, `advanced`, `fast`, `ultra-fast`. Any other value falls back to `basic`.
- Errors are logged and rethrown so the caller (agent) can surface issues.

## Extra tips
- Keep queries concise and specific for better relevance.
- Use `advanced` when you need more thorough coverage; use `fast`/`ultra-fast` when speed matters.
- Consider post-processing results (ranking, filtering) if you add downstream steps like summarization or citation extraction.
