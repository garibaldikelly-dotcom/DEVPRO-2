function loadProjects(){
  view.innerHTML=`
    <button onclick="openProjectForm()">➕ Nuevo Proyecto</button>
    <div class="grid">
      ${State.projects.map(p=>`
        <div class="card">
          <h3>${p.title}</h3>
          <span class="badge ${p.status.toLowerCase()}">${p.status}</span>
          <p>${p.description}</p>
          <span class="badge ${p.priority.toLowerCase()}">${p.priority}</span>
          <p>📅 ${p.start} → ${p.end}</p>
          <p>📊 Progreso: ${p.progress}%</p>
          <button onclick="editProject(${p.id})">✏️ Editar</button>
          <button onclick="deleteProject(${p.id})">🗑 Eliminar</button>
        </div>
      `).join("")}
    </div>
  `;
}

function openProjectForm(){
  modal.innerHTML=`
    <div class="modal-content">
      <h3>Nuevo Proyecto</h3>
      <input id="ptitle" placeholder="Título del proyecto">
      <textarea id="pdesc" placeholder="Descripción"></textarea>

      <select id="pstatus">
        <option>Activo</option>
        <option>En Pausa</option>
        <option>Completado</option>
      </select>

      <select id="pprio">
        <option>Alta</option>
        <option>Media</option>
        <option>Baja</option>
      </select>

      <input id="pstart" type="date">
      <input id="pend" type="date">
      <input id="pprog" type="number" placeholder="Progreso %">

      <button onclick="addProject()">Guardar</button>
    </div>`;
  modal.classList.remove("hidden");
}

function addProject() {
  const project = {
    id: Date.now(),
    title: ptitle.value,
    description: pdesc.value,
    status: pstatus.value,
    priority: pprio.value,
    start: pstart.value,
    end: pend.value,
    progress: +pprog.value
  };
  State.projects.push(project);
  saveState();
  modal.classList.add("hidden");
  showNotification("✅ Nuevo proyecto agregado", project.title);
  loadProjects();
}
function editProject(id){
  const p = State.projects.find(p=>p.id===id);
  editingProjectId = id;

  modal.innerHTML = `
    <div class="modal-content">
      <h3>Editar Proyecto</h3>
      <input id="ptitle" value="${p.title}">
      <textarea id="pdesc">${p.description}</textarea>

      <select id="pstatus">
        <option ${p.status==="Activo"?"selected":""}>Activo</option>
        <option ${p.status==="En Pausa"?"selected":""}>En Pausa</option>
        <option ${p.status==="Completado"?"selected":""}>Completado</option>
      </select>

      <select id="pprio">
        <option ${p.priority==="Alta"?"selected":""}>Alta</option>
        <option ${p.priority==="Media"?"selected":""}>Media</option>
        <option ${p.priority==="Baja"?"selected":""}>Baja</option>
      </select>

      <input id="pstart" type="date" value="${p.start}">
      <input id="pend" type="date" value="${p.end}">
      <input id="pprog" type="number" value="${p.progress}">

      <button onclick="updateProject()">Guardar Cambios</button>
    </div>`;
  modal.classList.remove("hidden");
}

let editingProjectId = null;

function updateProject() {
  const p = State.projects.find(p => p.id === editingProjectId);
  if (!p) return;

  p.title = ptitle.value;
  p.description = pdesc.value;
  p.status = pstatus.value;
  p.priority = pprio.value;
  p.start = pstart.value;
  p.end = pend.value;
  p.progress = pprog.value;

  saveState();
  modal.classList.add("hidden");
  showNotification("✅ Proyecto actualizado", p.title);
  editingProjectId = null;
  loadProjects();
}

function deleteProject(id){
  if(!confirm("¿Eliminar este proyecto?")) return;
  State.projects = State.projects.filter(p=>p.id!==id);
  saveState();
  loadProjects();
}
function addProject(){
  const project = {
    id:Date.now(),
    title:ptitle.value,
    description:pdesc.value,
    status:pstatus.value,
    priority:pprio.value,
    start:pstart.value,
    end:pend.value,
    progress:pprog.value
  };
  State.projects.push(project);
  saveState();
  modal.classList.add("hidden");
  loadProjects();

  ensureNotificationPermission(() => {
    showNotification("📁 Nuevo proyecto", project.title);
  });
}

function updateProject(){
  const p = State.projects.find(p => p.id === editingProjectId);
  p.title = ptitle.value;
  p.description = pdesc.value;
  p.status = pstatus.value;
  p.priority = pprio.value;
  p.start = pstart.value;
  p.end = pend.value;
  p.progress = pprog.value;
  saveState();
  modal.classList.add("hidden");
  editingProjectId = null;
  loadProjects();

  ensureNotificationPermission(() => {
    showNotification("✏️ Proyecto actualizado", p.title);
  });
}

function deleteProject(id){
  const p = State.projects.find(p => p.id === id);
  if(!p || !confirm("¿Eliminar este proyecto?")) return;
  State.projects = State.projects.filter(pr=>pr.id!==id);
  saveState();
  loadProjects();

  ensureNotificationPermission(() => {
    showNotification("🗑 Proyecto eliminado", p.title);
  });
}
