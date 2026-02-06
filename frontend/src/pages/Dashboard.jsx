import { useApp } from "../context/AppContext";
import Charts from "../components/Charts";

export default function Dashboard() {
  const { tasks, projects } = useApp();

  return (
    <>
      <div className="stats">
        <div className="stat">📁 Proyectos: {projects.length}</div>
        <div className="stat">📝 Tareas: {tasks.length}</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Charts tasks={tasks} />
        <Charts tasks={tasks} />
      </div>
    </>
  );
}
