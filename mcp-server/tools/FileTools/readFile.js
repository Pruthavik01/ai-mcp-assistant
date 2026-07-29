import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default async function readFile({ filename }) {
  const filePath = path.join(__dirname, "../../files", filename);

  const text = await fs.readFile(filePath, "utf-8");

  return {
    filename,
    content: text,
  };
}