import fs from "fs";
import path from "path";

const LOG_DIR = path.resolve("logs");
const LOG_FILE_PATH = path.join(LOG_DIR, "error.log");

export const logError = (err) => {
  try {
    fs.mkdirSync(LOG_DIR, { recursive: true });

    const errorDetail =
      err instanceof Error ? err.stack || err.message : String(err);

    const message = `\n${new Date().toISOString()}\nError: ${errorDetail}\n-----------------------------------\n`;

    fs.appendFileSync(LOG_FILE_PATH, message, "utf8");
  } catch {
    // Logging failure should never crash the application
  }
};