// notification.js

// Pedir permiso de forma segura
function ensureNotificationPermission(callback) {
  if (!("Notification" in window)) {
    console.warn("Este navegador no soporta notificaciones");
    return;
  }

  if (Notification.permission === "granted") {
    callback();
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        callback();
      } else {
        console.warn("Usuario no permitió notificaciones");
      }
    });
  } else {
    console.warn("Usuario ha rechazado notificaciones previamente");
  }
}

// Mostrar notificación
function showNotification(title, message) {
  if (Notification.permission === "granted") {
    const notification = new Notification(title, {
      body: message,
      icon: "assets/logo.svg"
    });

    notification.onclick = () => window.focus();
  }
}

// Inicializar al cargar
document.addEventListener("DOMContentLoaded", () => {
  ensureNotificationPermission(() => console.log("Notificaciones activas ✅"));
});
