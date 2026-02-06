import { useState } from "react";
import { useApp } from "../context/AppContext";
import { login } from "../services/api";

export default function Login() {
  const { setUser } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const data = await login(email, password);
      localStorage.setItem("token", data.token);
      setUser(data.user);
    } catch {
      alert("Login incorrecto");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Iniciar Sesión</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Entrar</button>
      </div>
    </div>
  );
}
