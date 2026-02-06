import { useApp } from "../context/AppContext";

export default function Team() {
  const { users } = useApp();

  return (
    <div className="grid">
      {users.map(u => (
        <div className="card" key={u.id}>
          <h3>{u.name}</h3>
          <p>{u.role}</p>
        </div>
      ))}
    </div>
  );
}

