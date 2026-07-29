// index.js
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "readline";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// ---- Local (non-MCP) tools ----
const localTools = {
  get_current_temperature: {
    type: "function",
    name: "get_current_temperature",
    description: "Gets the current temperature for a given location.",
    parameters: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "The city name, e.g. San Francisco",
        },
      },
      required: ["location"],
    },
  },
  get_current_time: {
    type: "function",
    name: "get_current_time",
    description: "Gets the current time.",
    parameters: { type: "object", properties: {} },
  },
};

const localFunctionHandlers = {
  get_current_temperature: ({ location }) => ({
    location,
    temperature: "25°C",
    unit: "Celsius",
  }),
  get_current_time: () => ({
    dateTime: new Date().toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }),
  }),
};

// ---- Connect to the MCP server ----
const mcpTransport = new StdioClientTransport({
  command: "node",
  args: ["mcp-server/server.js"],
});

const mcpClient = new Client({ name: "gemini-client", version: "1.0.0" });
await mcpClient.connect(mcpTransport);

// Discover MCP tools
const { tools: mcpToolList } = await mcpClient.listTools();
console.log(
  "Connected to MCP server. Tools available:",
  mcpToolList.map((t) => t.name).join(", ")
);

// Convert MCP tools to Gemini format
const mcpTools = mcpToolList.map((tool) => ({
  type: "function",
  name: tool.name,
  description: tool.description,
  parameters: tool.inputSchema,
}));

const mcpToolNames = new Set(mcpToolList.map((t) => t.name));

// All tools combined
const allTools = [
  ...Object.values(localTools),
  ...mcpTools,
];

// ---- Function execution router ----
async function executeFunction(name, args) {
  if (localFunctionHandlers[name]) {
    const result = localFunctionHandlers[name](args);
    return JSON.stringify(result);
  }

  if (mcpToolNames.has(name)) {
    const result = await mcpClient.callTool({ name, arguments: args });
    const text = result.content?.[0]?.text ?? JSON.stringify(result);
    return text;
  }

  throw new Error(`Unknown function: ${name}`);
}

// ---- Stateful conversation using Interactions API ----
let previousInteractionId = null;

async function ask(userMessage) {
  let input = userMessage;
  let interaction;

  // Keep looping if model calls functions
  while (true) {
    const request = {
      model: process.env.MODEL || "gemini-3.1-flash-lite",
      input,
      tools: allTools,
    };

    // KEY: Chain with previous interaction for server-side memory
    if (previousInteractionId) {
      request.previous_interaction_id = previousInteractionId;
    }

    interaction = await ai.interactions.create(request);
    previousInteractionId = interaction.id;

    // Check if model called any functions
    const functionResults = [];
    for (const step of interaction.steps) {
      if (step.type === "function_call") {
        const result = await executeFunction(step.name, step.arguments);
        console.log(
          `Called ${step.name}(${JSON.stringify(step.arguments)})`
        );

        functionResults.push({
          type: "function_result",
          name: step.name,
          call_id: step.id,
          result: [{ type: "text", text: result }],
        });
      }
    }

    // If no functions were called, we're done
    if (functionResults.length === 0) {
      break;
    }

    // Otherwise, send function results back and loop
    input = functionResults;
  }

  // Print final response
  console.log("\nGemini:");
  console.log(interaction.output_text);
}

// ---- REPL chat loop ----
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function chatLoop() {
  rl.question("You: ", async (question) => {
    if (question.toLowerCase() === "exit") {
      console.log("Goodbye!");
      rl.close();
      process.exit(0);
    }

    try {
      await ask(question);
    } catch (err) {
      console.error("Error:", err.message);
    }

    chatLoop();
  });
}

console.log("Chat started. Type 'exit' to quit.\n");
chatLoop();