// tasks-api.js

// Crear tarea en el backend y actualizar el estado local
async function createTask(title) {
  if (!title || !State.user) return;

  try {
    const res = await fetch("http://localhost:3002/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        userId: State.user.id,
        status: "todo",
        priority: "media",
        hours: 1
      })
    });

    if (!res.ok) throw new Error("Error al crear la tarea");

    const task = await res.json();
    console.log("✅ Tarea creada:", task);

    // Actualizar estado local
    State.tasks.push(task);
    saveState();

    // Actualizar UI si estamos en Kanban o Dashboard
    if (document.querySelector(".kanban")) renderTasks();
    if (document.getElementById("tasksChart")) updateDashboard();

  } catch (err) {
    console.error("❌ Error creando tarea:", err);
    notify("error", "No se pudo crear la tarea");
  }
}
