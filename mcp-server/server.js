import dotenv from "dotenv";
dotenv.config();

import connectDB from "./db.js";

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    ListToolsRequestSchema,
    CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import readFile from "./tools/FileTools/readFile.js";
import listFiles from "./tools/FileTools/listFiles.js";
import searchUsers from "./tools/MongoDB/searchUsers.js";
import getUser from "./tools/MongoDB/getUser.js";
import createUser from "./tools/MongoDB/createUser.js"
import deleteUser from "./tools/MongoDB/deleteUser.js";
import tools from "./tools/RegisterTools.js";

await connectDB();

const server = new Server(

    {
        name: "users-mcp-server",
        version: "1.0.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

/* ---------------- LIST TOOLS ---------------- */

server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools,
}));

/* ---------------- ROUTER ---------------- */

const handlers = {
    read_file: readFile,
    list_files: listFiles,
    search_users: searchUsers,
    get_user: getUser,
    create_user: createUser, 
    delete_user: deleteUser,
};

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    const handler = handlers[name];

    if (!handler) {
        throw new Error(`Unknown tool: ${name}`);
    }

    try {
        const result = await handler(args);

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(result, null, 2),
                },
            ],
        };
    } catch (err) {
        return {
            isError: true,
            content: [
                {
                    type: "text",
                    text: err.message,
                },
            ],
        };
    }
});

const transport = new StdioServerTransport();

await server.connect(transport);

console.error("✅ MCP Server Started");