// ===============================
// KANBAN
// ===============================

let draggedTaskId = null;
let editingTaskId = null;
const modal = document.getElementById("modal");

// ---------------- LOAD KANBAN ----------------
function loadKanban(){
  view.innerHTML = `
    <button class="primary" onclick="openTaskForm()">➕ Nueva Tarea</button>

    <div class="kanban">
      ${[
        {id:"todo", label:"📝 Por Hacer"},
        {id:"progress", label:"⚙️ En Progreso"},
        {id:"review", label:"🔍 En Revisión"},
        {id:"done", label:"✅ Completadas"}
      ].map(c=>`
        <div class="column"
             data-status="${c.id}"
             ondragover="allowDrop(event)"
             ondrop="dropTask(event)">
          <h4>${c.label}</h4>
          <div class="tasks"></div>
        </div>
      `).join("")}
    </div>
  `;
  renderTasks();
}

// ---------------- RENDER TAREAS ----------------
function renderTasks(){
  document.querySelectorAll(".tasks").forEach(c=>c.innerHTML="");

  State.tasks.forEach(t=>{
    const card = document.createElement("div");
    card.className = "task";
    card.draggable = true;
    card.dataset.id = t.id;
    card.ondragstart = dragTask;

    card.innerHTML = `
      <div class="task-header">
        <strong>${t.title}</strong>
        <span class="priority ${t.priority.toLowerCase()}">${t.priority}</span>
      </div>

      <p class="task-desc">${t.description || ""}</p>

      <div class="task-footer">
        <small>⏱ ${t.hours || 0}h</small>
        <div class="task-actions">
          <button onclick="editTask(${t.id})">✏️</button>
          <button onclick="deleteTask(${t.id})">🗑</button>
        </div>
      </div>
    `;

    document
      .querySelector(`[data-status="${t.status}"] .tasks`)
      .appendChild(card);
  });
}

// ---------------- DRAG & DROP ----------------
function dragTask(e){
  draggedTaskId = e.target.dataset.id;
  e.dataTransfer.effectAllowed = "move";
  e.target.classList.add("dragging");
}

function allowDrop(e){
  e.preventDefault();
  e.currentTarget.classList.add("drag-over");
}

function dropTask(e){
  e.preventDefault();
  const column = e.currentTarget;
  const newStatus = column.dataset.status;

  const task = State.tasks.find(t=>t.id == draggedTaskId);
  if(task){
    task.status = newStatus;
    saveState();
    renderTasks();
  }

  cleanupDrag();
}

function cleanupDrag(){
  draggedTaskId = null;
  document.querySelectorAll(".dragging,.drag-over").forEach(el=>el.classList.remove("dragging","drag-over"));
}

// ---------------- CRUD ----------------
function openTaskForm(){
  editingTaskId = null;
  modal.innerHTML = `
    <div class="modal-content">
      <h3>Nueva Tarea</h3>

      <input id="ttitle" placeholder="Título">
      <textarea id="tdesc" placeholder="Descripción"></textarea>

      <select id="tproj">
        ${State.projects.map(p=>`<option value="${p.id}">${p.title}</option>`).join("")}
      </select>

      <select id="tprio">
        <option>Alta</option>
        <option>Media</option>
        <option>Baja</option>
      </select>

      <select id="tass">
        ${State.users.map(u=>`<option value="${u.id}">${u.name} (${u.role})</option>`).join("")}
      </select>

      <input id="tdate" type="date" value="${new Date().toISOString().split('T')[0]}">
      <input id="thours" type="number" placeholder="Horas estimadas">

      <button onclick="addTask()">Guardar</button>
    </div>
  `;
  modal.classList.remove("hidden");
}

function addTask(){
  const ttitle = document.getElementById("ttitle").value;
  const tdesc = document.getElementById("tdesc").value;
  const tproj = document.getElementById("tproj").value;
  const tprio = document.getElementById("tprio").value;
  const tass = document.getElementById("tass").value;
  const tdate = document.getElementById("tdate").value;
  const thours = document.getElementById("thours").value;

  State.tasks.push({
    id: Date.now(),
    title: ttitle,
    description: tdesc,
    project: +tproj,
    priority: tprio,
    assignedTo: +tass,
    date: tdate,
    hours: +thours,
    status: "todo"
  });

  saveState();
  modal.classList.add("hidden");
  loadKanban();
}

// ---------------- EDIT / UPDATE ----------------
function editTask(id){
  editingTaskId = id;
  const t = State.tasks.find(t=>t.id===id);

  modal.innerHTML = `
    <div class="modal-content">
      <h3>Editar Tarea</h3>

      <input id="ttitle" value="${t.title}">
      <textarea id="tdesc">${t.description}</textarea>

      <select id="tprio">
        <option ${t.priority==="Alta"?"selected":""}>Alta</option>
        <option ${t.priority==="Media"?"selected":""}>Media</option>
        <option ${t.priority==="Baja"?"selected":""}>Baja</option>
      </select>

      <select id="tstatus">
        <option value="todo" ${t.status==="todo"?"selected":""}>Por hacer</option>
        <option value="progress" ${t.status==="progress"?"selected":""}>En progreso</option>
        <option value="review" ${t.status==="review"?"selected":""}>En revisión</option>
        <option value="done" ${t.status==="done"?"selected":""}>Completada</option>
      </select>

      <input id="tdate" type="date" value="${t.date}">
      <input id="thours" type="number" value="${t.hours}">

      <button onclick="updateTask()">Guardar Cambios</button>
    </div>
  `;
  modal.classList.remove("hidden");
}

function updateTask(){
  if(editingTaskId === null) return;

  const t = State.tasks.find(t=>t.id===editingTaskId);
  t.title = document.getElementById("ttitle").value;
  t.description = document.getElementById("tdesc").value;
  t.priority = document.getElementById("tprio").value;
  t.status = document.getElementById("tstatus").value;
  t.date = document.getElementById("tdate").value;
  t.hours = +document.getElementById("thours").value;

  saveState();
  modal.classList.add("hidden");
  editingTaskId = null;
  loadKanban();
}

// ---------------- DELETE ----------------
function deleteTask(id){
  if(!confirm("¿Eliminar esta tarea?")) return;
  State.tasks = State.tasks.filter(t=>t.id!==id);
  saveState();
  loadKanban();
}
function addTask(){
  const ttitle = document.getElementById("ttitle").value;
  const tdesc = document.getElementById("tdesc").value;
  const tproj = document.getElementById("tproj").value;
  const tprio = document.getElementById("tprio").value;
  const tass = document.getElementById("tass").value;
  const tdate = document.getElementById("tdate").value;
  const thours = document.getElementById("thours").value;

  const newTask = {
    id: Date.now(),
    title: ttitle,
    description: tdesc,
    project: +tproj,
    priority: tprio,
    assignedTo: +tass,
    date: tdate,
    hours: +thours,
    status: "todo"
  };

  State.tasks.push(newTask);
  saveState();
  modal.classList.add("hidden");
  loadKanban();

  ensureNotificationPermission(() => {
    showNotification("📝 Nueva tarea creada", `${newTask.title}`);
  });
}

function updateTask(){
  if(editingTaskId === null) return;

  const t = State.tasks.find(t=>t.id===editingTaskId);
  t.title = document.getElementById("ttitle").value;
  t.description = document.getElementById("tdesc").value;
  t.priority = document.getElementById("tprio").value;
  t.status = document.getElementById("tstatus").value;
  t.date = document.getElementById("tdate").value;
  t.hours = +document.getElementById("thours").value;

  saveState();
  modal.classList.add("hidden");
  editingTaskId = null;
  loadKanban();

  ensureNotificationPermission(() => {
    showNotification("✏️ Tarea actualizada", t.title);
  });
}

function deleteTask(id){
  const t = State.tasks.find(t => t.id === id);
  if(!t || !confirm("¿Eliminar esta tarea?")) return;
  State.tasks = State.tasks.filter(t=>t.id!==id);
  saveState();
  loadKanban();

  ensureNotificationPermission(() => {
    showNotification("🗑 Tarea eliminada", t.title);
  });
}

function dropTask(e){
  e.preventDefault();
  const column = e.currentTarget;
  const newStatus = column.dataset.status;

  const task = State.tasks.find(t=>t.id == draggedTaskId);
  if(task){
    const oldStatus = task.status;
    task.status = newStatus;
    saveState();
    renderTasks();

    if (oldStatus !== newStatus) {
      ensureNotificationPermission(() => {
        showNotification("🔄 Tarea movida", `${task.title} → ${newStatus}`);
      });
    }
  }

  cleanupDrag();
}
