import "dotenv/config";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { HumanMessage, createAgent, tool } from "langchain";
import * as z from "zod";
import { sendMail } from "./services/mail.service.js";
import { webSearch } from "./services/webSearch.service.js";

// Build the email tool schema once so the agent can call it when needed.
const emailTool = tool(sendMail, {
    name: "emailTool",
    description: "Use this tool to send an email.",
    schema: z.object({
        to: z.string().describe("The recipient's email address"),
        subject: z.string().describe("The subject of the email"),
        html: z.string().describe("The HTML content of the email"),
    }),
});

const webSearchTool = tool(webSearch, {
    name: "webSearchTool",
    description: "Use this tool to perform a web search.",
    schema: z.object({
        query: z.string().describe("The search query"),
        search_depth: z
            .enum(["basic", "advanced", "fast", "ultra-fast"])
            .default("basic")
            .describe("Search depth: basic, advanced, fast, ultra-fast. Default is basic."),
    }),
});


// Create the agent with the email tool available for use.
const agent = createAgent({
    model: "mistral-small-latest",
    tools: [emailTool, webSearchTool],
});

async function startChatSession() {
    const rl = readline.createInterface({ input, output });
    const messages = [];

    try {
        console.log("-----------------------------------------");
        console.log("Mistral AI Chat Session Started");
        console.log("Type 'exit' to quit.");
        console.log("-----------------------------------------\n");

        while (true) {
            const userInput = await rl.question("You: ");
            const normalized = userInput.trim().toLowerCase();

            if (normalized === "exit") {
                console.log("\nAI: Goodbye!\n");
                break;
            }

            messages.push(new HumanMessage(userInput));

            const res = await agent.invoke({ messages });
            const lastMessage = res.messages.at(-1);

            if (!lastMessage) {
                console.log("\nAI: (no response received)\n");
                continue;
            }

            messages.push(lastMessage);
            console.log(`\nAI: ${lastMessage.content}\n`);
        }
    } finally {
        rl.close();
    }
}

startChatSession().catch((err) => {
    console.error("Chat session terminated due to an error", err);
});
