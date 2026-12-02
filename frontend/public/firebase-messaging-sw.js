// public/firebase-messaging-sw.js

importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAOoNuDYivcmFm9Rz9ap6zclNTiDF2Sfn4",
  authDomain: "contentnest-610c5.firebaseapp.com",
  projectId: "contentnest-610c5",
  storageBucket: "contentnest-610c5.appspot.com",
  messagingSenderId: "220809964282",
  appId: "1:220809964282:web:f1ff5525df0f374b1a7743",
});

const messaging = firebase.messaging();

// Background notifications handle karne ke liye
messaging.onBackgroundMessage(function(payload) {
  console.log('Received background message ', payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.data.image || '/logo.png', // Agar image backend se aaye
    data: {
      url: payload.data.url // Jo link hum backend se bhejenge
    }
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

// Notification par CLICK karne par website kholne ke liye logic
self.addEventListener('notificationclick', function(event) {
  event.notification.close(); // Notification ko band karo

  const targetUrl = event.notification.data.url || '/'; // Default home page agar link na mile

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      // Agar website pehle se khuli hai toh uspar le jao
      for (const client of clientList) {
        if (client.url === targetUrl && 'focus' in client) {
          return client.focus();
        }
      }
      // Agar nahi khuli toh naya tab kholo
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
