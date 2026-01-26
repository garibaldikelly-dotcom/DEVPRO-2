const API = "/api";

export async function getProjects() {
  const res = await fetch(`${API}/projects`);
  return res.json();
}

export async function createProject(data) {
  const res = await fetch(`${API}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateProject(id, data) {
  const res = await fetch(`${API}/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteProject(id) {
  await fetch(`${API}/projects/${id}`, { method: "DELETE" });
}

export async function getTasks() {
  const res = await fetch(`${API}/tasks`);
  return res.json();
}

export async function createTask(data) {
  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateTask(id, data) {
  const res = await fetch(`${API}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTask(id) {
  await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
}

export async function getUsers() {
  const res = await fetch(`${API}/users`);
  return res.json();
}
