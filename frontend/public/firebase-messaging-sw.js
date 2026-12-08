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

messaging.onBackgroundMessage(function(payload) {
  console.log('Received background message ', payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.data.image || '/logo.png',
    data: {
      url: payload.data.url
    }
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();

  const targetUrl = event.notification.data.url || '/';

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
