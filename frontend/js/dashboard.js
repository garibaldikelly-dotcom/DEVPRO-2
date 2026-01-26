function loadDashboard(){
  const activeProjects = State.projects.filter(p=>p.status==="Activo").length;
  const completedTasks = State.tasks.filter(t=>t.status==="done").length;
  const percent = State.tasks.length
    ? Math.round((completedTasks/State.tasks.length)*100)
    : 0;

  view.innerHTML=`
    <h1>📊 Dashboard</h1>

    <div class="stats">
      <div class="stat">
        <small>📁 Proyectos Activos</small>
        <h2>${activeProjects} / ${State.projects.length}</h2>
      </div>
      <div class="stat">
        <small>✅ Tareas Completadas</small>
        <h2>${percent}%</h2>
      </div>
      <div class="stat">
        <small>🎯 Mis Tareas</small>
        <h2>${State.tasks.filter(t=>t.assignedTo===State.user.id && t.status!=="done").length}</h2>
      </div>
      <div class="stat">
        <small>👥 Miembros Activos</small>
        <h2>${State.users.length}</h2>
      </div>
    </div>
  `;
}
