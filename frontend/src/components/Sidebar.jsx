export default function Sidebar({ setView }) {
  return (
    <aside className="sidebar">
      <button onClick={() => setView("dashboard")}>📊 Dashboard</button>
      <button onClick={() => setView("kanban")}>📝 Kanban</button>
      <button onClick={() => setView("projects")}>📁 Projects</button>
      <button onClick={() => setView("team")}>👥 Team</button>
    </aside>
  );
}
