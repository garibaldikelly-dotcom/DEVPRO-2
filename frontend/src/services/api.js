const API_URL = "http://localhost:4000/api";

export async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  if (!res.ok) throw new Error("Credenciales inválidas");
  return res.json();
}


/* ================= AUTH ================= */

export async function login(email, password) {
  // 🔹 MOCK TEMPORAL
  if (password !== "1234") throw new Error("Credenciales inválidas");

  return {
    id: 1,
    name: "Admin",
    email,
    role: "Admin",
    token: "fake-jwt-token"
  };

  // 🔹 REAL (cuando conectes backend)
  /*
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type":"application/json" },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error("Login inválido");
  return res.json();
  */
}

/* ================= TASKS ================= */

export async function getTasks() {
  return [
    { id:1, title:"Login UI", status:"todo", priority:"Alta" },
    { id:2, title:"Kanban", status:"progress", priority:"Media" },
    { id:3, title:"Dashboard", status:"done", priority:"Alta" }
  ];
}

/* ================= PROJECTS ================= */

export async function getProjects() {
  return [
    { id:1, title:"DevPro Platform", status:"Activo" }
  ];
}

/* ================= USERS ================= */

export async function getUsers() {
  return [
    { id:1, name:"Admin", role:"Admin" },
    { id:2, name:"Dev", role:"Developer" }
  ];
}
