

"use client";

import { useEffect } from "react";
import { messaging, getToken } from "../firebase";
import { onMessage } from "firebase/messaging";

export default function PushNotification() {
  useEffect(() => {
    const setupPush = async () => {
      try {
        // Notification permission
        const permission = await Notification.requestPermission();
        if (permission !== "granted") return;

        // Service worker registration
        const registration = await navigator.serviceWorker.register(
          "/firebase-messaging-sw.js"
        );

        // Get FCM token
        const token = await getToken(messaging, {
          vapidKey:
            "BC3xOfu_FCSYvoMVfklN0jE351F6KdbUEJJFkm8OC83vp1hsyoI6EpRXK99sqRl3yP4AuSPTjvvZyui3pg9LP14",
          serviceWorkerRegistration: registration,
        });

        if (!token) return;

        // Send token to backend (silent fail safe)
        fetch(`${process.env.NEXT_PUBLIC_API}/save-token`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        }).catch(() => {
          // silent fail
        });

        // Foreground messages
        onMessage(messaging, (payload) => {
          try {
            registration.showNotification(
              payload?.notification?.title || "Notification",
              {
                body: payload?.notification?.body || "",
                icon: "/logo.png",
              }
            );
          } catch {
            // silent fail
          }
        });
      } catch {
        // silent fail (no console error)
      }
    };

    setupPush();
  }, []);

  return null;
}