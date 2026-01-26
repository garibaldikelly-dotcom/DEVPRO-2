const API_URL = "http://localhost:5000/api";

// USERS
export async function fetchUsers(){ const res = await fetch(`${API_URL}/users`); return res.json(); }
export async function createUser(data){ return await fetch(`${API_URL}/users`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}).then(r=>r.json()); }
export async function updateUser(id,data){ return await fetch(`${API_URL}/users/${id}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}).then(r=>r.json()); }
export async function deleteUser(id){ return await fetch(`${API_URL}/users/${id}`,{method:"DELETE"}); }

// PROJECTS
export async function fetchProjects(){ const res = await fetch(`${API_URL}/projects`); return res.json(); }
export async function createProject(data){ return await fetch(`${API_URL}/projects`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}).then(r=>r.json()); }
export async function updateProject(id,data){ return await fetch(`${API_URL}/projects/${id}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}).then(r=>r.json()); }
export async function deleteProject(id){ return await fetch(`${API_URL}/projects/${id}`,{method:"DELETE"}); }

// TASKS
export async function fetchTasks(){ const res = await fetch(`${API_URL}/tasks`); return res.json(); }
export async function createTask(data){ return await fetch(`${API_URL}/tasks`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}).then(r=>r.json()); }
export async function updateTask(id,data){ return await fetch(`${API_URL}/tasks/${id}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}).then(r=>r.json()); }
export async function deleteTask(id){ await fetch(`${API_URL}/tasks/${id}`,{method:"DELETE"}); }
