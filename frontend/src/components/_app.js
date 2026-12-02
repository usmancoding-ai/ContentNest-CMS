// src/components/_app.js
"use client";

import { useEffect } from "react";
import { messaging, getToken } from "../firebase";
import { onMessage } from "firebase/messaging";

export default function PushNotification() {
  useEffect(() => {
    const setupPush = async () => {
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

      console.log("FCM TOKEN:", token);

      onMessage(messaging, (payload) => {
        console.log("Foreground notification:", payload);

        alert(
          `${payload.notification.title} - ${payload.notification.body}`
        );
      });
    };

    setupPush();
  }, []);

  return null;
}