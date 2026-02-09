// Verificar que el canvas exista
const canvas = document.getElementById("tasksChart");
if (!canvas) {
  console.warn("⚠️ No se encontró el elemento #tasksChart");
} else if (typeof Chart === "undefined") {
  console.error("❌ Chart.js no está cargado");
} else {

  const ctx = canvas.getContext("2d");

  // Datos por defecto si no existen
  const data = {
    labels: ["Pendientes", "En Progreso", "Completadas"],
    datasets: [{
      label: "Tareas",
      data: State.stats ? [
        State.stats.pending || 0,
        State.stats.inProgress || 0,
        State.stats.completed || 0
      ] : [5, 3, 8], // fallback para evitar errores
      backgroundColor: [
        "#f59e0b",
        "#4f46e5",
        "#22c55e"
      ],
      borderRadius: 8
    }]
  };

  new Chart(ctx, {
    type: "bar",
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}
