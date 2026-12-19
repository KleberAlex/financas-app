/* Service worker do Finanças.
   Existe para o iOS aceitar notificações do web app instalado na Tela
   de Início (registration.showNotification) e para abrir o aplicativo
   ao tocar numa notificação. Sem servidor de push, ele não recebe
   avisos com o aplicativo fechado: quem verifica os vencimentos é a
   própria página, ao abrir e enquanto estiver aberta. */
"use strict";

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var appUrl = new URL("../", self.registration.scope).href;
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then(function (clients) {
        for (var i = 0; i < clients.length; i++) {
          if ("focus" in clients[i]) return clients[i].focus();
        }
        if (self.clients.openWindow) return self.clients.openWindow(appUrl);
      })
  );
});
