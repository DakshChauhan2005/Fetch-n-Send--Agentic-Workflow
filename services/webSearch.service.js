import { tavily } from "@tavily/core";

const tvly = tavily({
    apiKey: process.env.TAVILY_KEY,
});

const DEPTH_OPTIONS = ["basic", "advanced", "fast", "ultra-fast"];

export async function webSearch({ query, search_depth = "basic" }) {
    try {
        const depth = DEPTH_OPTIONS.includes(search_depth) ? search_depth : "basic";
        // Tavily expects the query as a string and options as the second parameter.
        const res = await tvly.search(query, { search_depth: depth });
        // console.log("Web search results", res);
        return res;
    } catch (error) {
        console.error("Error performing web search", error);
        throw error;
    }
}