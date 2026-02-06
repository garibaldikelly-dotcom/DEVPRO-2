// ===============================
// LOCAL NOTIFICATIONS (LIVE SERVER SAFE)
// ===============================

let notificationsContainer;

document.addEventListener("DOMContentLoaded", () => {
  notificationsContainer = document.getElementById("notifications");
});

function notify(message, type = "info") {
  if (!notificationsContainer) return;

  const notif = document.createElement("div");
  notif.className = `notification ${type}`;
  notif.textContent = message;

  notificationsContainer.appendChild(notif);

  setTimeout(() => {
    notif.style.opacity = "0";
    setTimeout(() => notif.remove(), 300);
  }, 3000);
}
