// authenticate.js - login local demo
async function authenticate(email, password) {
  // Buscar usuario por email
  const user = demoUsers.find(u => u.email === email);

  // Validar existencia y contraseña
  if (!user) return null;
  if (user.password !== password) return null;

  // Retornar usuario (sin password por seguridad)
  const { password: _, ...userWithoutPass } = user;
  return userWithoutPass;
}

