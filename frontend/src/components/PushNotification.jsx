

"use client";

import { useEffect } from "react";
import { messaging, getToken } from "../firebase";
import { onMessage } from "firebase/messaging";

export default function PushNotification() {
  useEffect(() => {
    const setupPush = async () => {
      try {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") return;

        const registration = await navigator.serviceWorker.register(
          "/firebase-messaging-sw.js"
        );

        const token = await getToken(messaging, {
          vapidKey:
            "BC3xOfu_FCSYvoMVfklN0jE351F6KdbUEJJFkm8OC83vp1hsyoI6EpRXK99sqRl3yP4AuSPTjvvZyui3pg9LP14",
          serviceWorkerRegistration: registration,
        });

        if (!token) return;

        fetch(`${process.env.NEXT_PUBLIC_API}/save-token`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        }).catch(() => {
        });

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
          }
        });
      } catch {
      }
    };

    setupPush();
  }, []);

  return null;
}