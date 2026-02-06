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

/* =======================
   RENDER DE TAREAS
======================= */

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

/* =======================
   DRAG & DROP REAL
======================= */

let draggedTaskId = null;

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
  document
    .querySelectorAll(".dragging,.drag-over")
    .forEach(el=>el.classList.remove("dragging","drag-over"));
}

/* =======================
   CRUD
======================= */

function openTaskForm(){
  modal.innerHTML = `
    <div class="modal-content">
      <h3>Nueva Tarea</h3>

      <input id="ttitle" placeholder="Título">
      <textarea id="tdesc" placeholder="Descripción"></textarea>

      <select id="tproj">
        ${State.projects.map(p=>`<option value="${p.id}">${p.name}</option>`).join("")}

      </select>

      <select id="tprio">
        <option>Alta</option>
        <option>Media</option>
        <option>Baja</option>
      </select>

      <select id="tass">
        ${State.users.map(u=>`<option value="${u.id}">${u.name} (${u.role})</option>`).join("")}
      </select>

      <input id="tdate" type="date">
      <input id="thours" type="number" placeholder="Horas estimadas">

      <button onclick="addTask()">Guardar</button>
    </div>
  `;
  modal.classList.remove("hidden");
}

function addTask(){
  State.tasks.push({
    id: Date.now(),
    title: ttitle.value,
    description: tdesc.value,
    project: +tproj.value,
    priority: tprio.value,
    assignedTo: +tass.value,
    date: tdate.value,
    hours: thours.value,
    status: "todo"
  });

  saveState();
  modal.classList.add("hidden");
  loadKanban();
  notify("🧠 Nueva tarea creada", "success");
}

/* =======================
   EDITAR / ELIMINAR
======================= */

function editTask(id){
  const t = State.tasks.find(t=>t.id===id);
  editingTaskId = id;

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
  notify("📌 Tarea editada", "info");
}

function updateTask(){
  const t = State.tasks.find(t=>t.id===editingTaskId);

  t.title = ttitle.value;
  t.description = tdesc.value;
  t.priority = tprio.value;
  t.status = tstatus.value;
  t.date = tdate.value;
  t.hours = thours.value;

  saveState();
  modal.classList.add("hidden");
  editingTaskId = null;
  loadKanban();
  notify("✏️ Tarea actualizada", "success");
}

function deleteTask(id){
  if(!confirm("¿Eliminar esta tarea?")) return;
  State.tasks = State.tasks.filter(t=>t.id!==id);
  saveState();
  loadKanban();
  notify("🗑 Tarea eliminada", "warning");
}
