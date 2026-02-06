document.addEventListener("DOMContentLoaded", () => {
  const userInfo = document.getElementById("userInfo");

  if (State.user) {
    userInfo.textContent = `👋 ${State.user.name} (${State.user.role})`;
  }

  loadDashboard(); // 👈 clave
});
