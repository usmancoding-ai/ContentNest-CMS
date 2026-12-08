"use client";

import { MantineProvider } from "@mantine/core";
import { LoaderProvider } from "@/context/loaderContext";
import PushNotification from "@/components/PushNotification.jsx";
import CookieBanner from "@/components/CookieBanner";
import { useEffect } from "react";

export default function Providers({ children }) {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/firebase-messaging-sw.js");
    }
  }, []);

  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <LoaderProvider>
        <PushNotification />
        {children}
        <CookieBanner />
      </LoaderProvider>
    </MantineProvider>
  );
}