// ===============================
// state.js
// ===============================

const State = {
  user: null,
  users: typeof demoUsers !== "undefined" ? demoUsers : [],
  projects: typeof demoProjects !== "undefined" ? demoProjects : [],
  tasks: typeof demoTasks !== "undefined" ? demoTasks : []
};

// Guardar estado en localStorage
function saveState() {
  localStorage.setItem("devpro", JSON.stringify(State));
}

// Inicializar desde localStorage si existe
(function initState() {
  const s = localStorage.getItem("devpro");
  if (s) {
    try {
      const parsed = JSON.parse(s);
      Object.assign(State, parsed);
    } catch (err) {
      console.error("Error al cargar estado desde localStorage:", err);
    }
  }
})();
