let editingUserId = null;

function loadTeam() {
  view.innerHTML = `
    <button onclick="openUserForm()">➕ Nuevo Miembro</button>
    <div class="grid">
      ${State.users.map(u => `
        <div class="card">
          <h3>${u.name}</h3>
          <p>${u.role}</p>
          <small>${u.email}</small>
          <button onclick="editUser(${u.id})">✏️ Editar</button>
          <button onclick="deleteUser(${u.id})">🗑 Eliminar</button>
        </div>
      `).join("")}
    </div>
  `;
}

function openUserForm() {
  editingUserId = null;
  modal.innerHTML = `
    <div class="modal-content">
      <h3>Agregar Miembro</h3>
      <input id="uname" placeholder="Nombre">
      <input id="uemail" placeholder="Correo">
      <select id="urole">
        <option>Admin</option>
        <option>Developer</option>
        <option>Designer</option>
        <option>Manager</option>
      </select>
      <button onclick="addUser()">Guardar</button>
    </div>`;
  modal.classList.remove("hidden");
}

function addUser() {
  State.users.push({
    id: Date.now(),
    name: uname.value,
    email: uemail.value,
    role: urole.value
  });
  saveState();
  modal.classList.add("hidden");
  loadTeam();
}

function editUser(id) {
  const u = State.users.find(u => u.id === id);
  editingUserId = id;

  modal.innerHTML = `
    <div class="modal-content">
      <h3>Editar Miembro</h3>
      <input id="uname" value="${u.name}">
      <input id="uemail" value="${u.email}">
      <select id="urole">
        <option ${u.role === "Admin" ? "selected" : ""}>Admin</option>
        <option ${u.role === "Developer" ? "selected" : ""}>Developer</option>
        <option ${u.role === "Designer" ? "selected" : ""}>Designer</option>
        <option ${u.role === "Manager" ? "selected" : ""}>Manager</option>
      </select>
      <button onclick="updateUser()">Guardar Cambios</button>
    </div>`;
  modal.classList.remove("hidden");
}

function updateUser() {
  if (editingUserId === null) return;

  const u = State.users.find(u => u.id === editingUserId);
  if (!u) return;

  u.name = uname.value;
  u.email = uemail.value;
  u.role = urole.value;

  saveState();
  modal.classList.add("hidden");
  editingUserId = null;
  loadTeam();
}

function deleteUser(id) {
  if (!confirm("¿Eliminar este miembro?")) return;
  State.users = State.users.filter(u => u.id !== id);
  saveState();
  loadTeam();
}
