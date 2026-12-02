import fs from "fs";
import path from "path";

// logs folder ensure (optional safe check)
const logFilePath = path.join("logs", "error.log");

export const logError = (err) => {
  try {
    const message = `
${new Date().toISOString()}
Error: ${err.message}
-----------------------------------
`;

    fs.appendFileSync(logFilePath, message);
  } catch {
    // silent fail (avoid crash)
  }
};