console.log("SW: file loaded");

// 1️⃣ INSTALL EVENT
self.addEventListener("install", (event) => {
  console.log("SW: installing new service worker");

  // force immediate activation
  self.skipWaiting();
});

// 2️⃣ ACTIVATE EVENT
self.addEventListener("activate", (event) => {
  console.log("SW: activated");

  // take control of all pages instantly
  event.waitUntil(clients.claim());
});

// 3️⃣ FETCH EVENT (basic pass-through)
self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request));
});