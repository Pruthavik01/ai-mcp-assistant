import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default async function listFiles() {
    const dirPath = path.join(__dirname, "../../files");

    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    const files = entries
        .filter((entry) => entry.isFile())
        .map((entry) => ({
            name: entry.name,
            extension: path.extname(entry.name) || null,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));

    const filesWithSize = await Promise.all(
        files.map(async (file) => {
            const fullPath = path.join(dirPath, file.name);
            const stat = await fs.stat(fullPath);
            return {
                ...file,
                size: stat.size,
            };
        })
    );

    return {
        files: filesWithSize,
    };
}
