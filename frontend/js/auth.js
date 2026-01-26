function authenticate(email, password) {
  if (password !== "1234") return null;
  return demoUsers.find(u => u.email === email);
}
