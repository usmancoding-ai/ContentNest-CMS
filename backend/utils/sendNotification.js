import admin from "../config/firebase-admin.js";
import { logError } from "../utils/logger.js";

export async function sendNotification(tokens, title, body, link) {
  if (!tokens || tokens.length === 0) return;

  // 500 tokens ke chunks banana (Firebase limit)
  const chunks = [];
  for (let i = 0; i < tokens.length; i += 500) {
    chunks.push(tokens.slice(i, i + 500));
  }

  for (const chunk of chunks) {
    const message = {
      notification: { title, body },
      // Web aur Mobile dono par click karne se link khulega
      webpush: {
        fcmOptions: {
          link: link || "https://contentnest.blog"
        }
      },
      data: {
        url: link || "https://contentnest.blog"
      },
      tokens: chunk,
    };

    try {
      const response = await admin.messaging().sendEachForMulticast(message);
      console.log(`${response.successCount} notifications sent successfully.`);
      
      // OPTIONAL: Yahan aap expired tokens ko database se remove karne ka logic bhi dal sakte hain
    } catch (err) {
      logError(err);
    }
  }
}
