// ===============================
// DASHBOARD + REAL TIME CHARTS
// ===============================

let tasksChart;
let progressChart;

function loadDashboard() {
  const view = document.getElementById("view");

  view.innerHTML = `
    <h1>📊 Dashboard</h1>

    <div class="stats">
      <div class="stat">
        <small>📁 Proyectos Activos</small>
        <h2>${State.projects.filter(p => p.status === "Activo").length}</h2>
      </div>

      <div class="stat">
        <small>🧠 Tareas Totales</small>
        <h2>${State.tasks.length}</h2>
      </div>

      <div class="stat">
        <small>✅ Completadas</small>
        <h2>${State.tasks.filter(t => t.status === "done").length}</h2>
      </div>
    </div>
    <div class="charts">
      <div class="chart-card">
        <canvas id="tasksChart"></canvas>
      </div>
      <div class="chart-card">
      <canvas id="progressChart"></canvas>
      </div>
    </div>

  `;

  renderCharts();
}

// ===============================
// CHARTS
// ===============================

function renderCharts() {
  renderTasksChart();
  renderProgressChart();
}

function renderTasksChart() {
  const ctx = document.getElementById("tasksChart");

  const data = {
    todo: State.tasks.filter(t => t.status === "todo").length,
    doing: State.tasks.filter(t => t.status === "doing").length,
    done: State.tasks.filter(t => t.status === "done").length
  };

  if (tasksChart) tasksChart.destroy();

  tasksChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Pendientes", "En Proceso", "Completadas"],
      datasets: [{
        data: [data.todo, data.doing, data.done]
      }]
    }
  });
}

function renderProgressChart() {
  const ctx = document.getElementById("progressChart");

  const completed = State.tasks.filter(t => t.status === "done").length;
  const total = State.tasks.length || 1;

  if (progressChart) progressChart.destroy();

  progressChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Completado", "Restante"],
      datasets: [{
        data: [completed, total - completed]
      }]
    }
  });
}

// ===============================
// REAL TIME UPDATE
// ===============================

function updateDashboard() {
  if (document.getElementById("tasksChart")) {
    renderCharts();
  }
  notify("📊 Dashboard actualizado", "info");
}
