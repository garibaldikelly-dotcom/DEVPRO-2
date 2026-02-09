let tasksChart;
let progressChart;

function loadDashboard() {
  const view = document.getElementById("view");
  if (!view || typeof State === "undefined") return;

  const activeProjects = State.projects?.filter(p => p.status === "Activo").length || 0;
  const totalTasks = State.tasks?.length || 0;
  const completedTasks = State.tasks?.filter(t => t.status === "done").length || 0;

  view.innerHTML = `
    <h1>📊 Dashboard</h1>

    <div class="stats">
      <div class="stat">
        <small>📁 Proyectos Activos</small>
        <h2>${activeProjects}</h2>
      </div>
      <div class="stat">
        <small>🧠 Tareas Totales</small>
        <h2>${totalTasks}</h2>
      </div>
      <div class="stat">
        <small>✅ Completadas</small>
        <h2>${completedTasks}</h2>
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

function renderCharts() {
  renderTasksChart();
  renderProgressChart();
}

function renderTasksChart() {
  const ctx = document.getElementById("tasksChart");
  if (!ctx) return;

  const data = {
    todo: State.tasks?.filter(t => t.status === "todo").length || 0,
    progress: State.tasks?.filter(t => t.status === "progress").length || 0,
    done: State.tasks?.filter(t => t.status === "done").length || 0
  };

  if (tasksChart) tasksChart.destroy();

  tasksChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Pendientes", "En Proceso", "Completadas"],
      datasets: [{
        data: [data.todo, data.progress, data.done],
        backgroundColor: ["#f59e0b", "#4f46e5", "#22c55e"],
        borderRadius: 6
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
  });
}

function renderProgressChart() {
  const ctx = document.getElementById("progressChart");
  if (!ctx) return;

  const completed = State.tasks?.filter(t => t.status === "done").length || 0;
  const total = State.tasks?.length || 1;

  if (progressChart) progressChart.destroy();

  progressChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Completado", "Restante"],
      datasets: [{ data: [completed, total - completed], backgroundColor: ["#22c55e", "#e5e7eb"] }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom" } } }
  });
}

function updateDashboard() {
  if (!State || !document.getElementById("tasksChart")) return;
  renderCharts();
}
