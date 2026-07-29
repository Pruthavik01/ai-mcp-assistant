import mongoose from "mongoose";

import dns from "node:dns";

dns.setServers([
    "1.1.1.1",
    "8.8.8.8"
]);

export default async function connectDB() {
    if (!process.env.MONGO_URI) {
        console.warn("⚠️ MONGO_URI not set; skipping MongoDB connection.");
        return;
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (error) {
        console.warn("⚠️ MongoDB connection failed; continuing without DB:", error.message);
    }
}
