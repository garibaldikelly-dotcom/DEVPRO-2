import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { user } = useApp();

  return (
    <nav className="navbar">
      <strong>DevPro</strong>
      <span>{user?.name} ({user?.role})</span>
    </nav>
  );
}
