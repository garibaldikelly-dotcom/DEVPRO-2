import { useApp } from "../context/AppContext";

export default function Topbar() {
  const { user, setUser } = useApp();

  function logout() {
    setUser(null);
  }

  return (
    <header className="topbar">
      <div>
        <strong>{user?.name}</strong>
        <small style={{ marginLeft: 10, color: "#64748b" }}>
          {user?.role}
        </small>
      </div>

      <button onClick={logout}>
        Cerrar sesión
      </button>
    </header>
  );
}
