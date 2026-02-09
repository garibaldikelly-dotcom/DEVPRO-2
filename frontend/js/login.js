const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = await authenticate(email, password);

  if (!user) {
    alert("❌ Usuario o contraseña incorrecta");
    return;
  }

  // Guardar usuario en estado y localStorage
  State.user = user;
  saveState();

  // Redirigir a app
  window.location.href = "app.html";
});
