import admin from "../config/firebase-admin.js";
import { logError } from "../utils/logger.js";

const DEFAULT_URL = "https://contentnest.blog";
const CHUNK_SIZE = 500;

export async function sendNotification(tokens, title, body, link) {
  if (!Array.isArray(tokens) || tokens.length === 0) return;

  const targetUrl = link || DEFAULT_URL;

  for (let i = 0; i < tokens.length; i += CHUNK_SIZE) {
    const chunk = tokens.slice(i, i + CHUNK_SIZE);
    const message = {
      notification: { title, body },
      webpush: {
        fcmOptions: { link: targetUrl },
      },
      data: { url: targetUrl },
      tokens: chunk,
    };

    try {
      const response = await admin.messaging().sendEachForMulticast(message);
      console.log(`${response.successCount} notifications sent successfully.`);
    } catch (err) {
      logError(err);
    }
  }
}