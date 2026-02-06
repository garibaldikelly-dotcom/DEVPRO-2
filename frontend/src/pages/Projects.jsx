import { useApp } from "../context/AppContext";

export default function Projects() {
  const { projects } = useApp();

  return (
    <div className="grid">
      {projects.map(p => (
        <div className="card" key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.status}</p>
        </div>
      ))}
    </div>
  );
}
