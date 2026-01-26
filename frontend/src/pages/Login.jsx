import { useState } from "react";
import { login as apiLogin } from "../services/auth";
import { useApp } from "../context/AppContext";

export default function Login() {
  const { login } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async e => {
    e.preventDefault();
    const data = await apiLogin(email, password);
    login(data.user, data.token);
  };

  return (
    <form onSubmit={submit} className="login">
      <h2>DevPro</h2>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
      <button>Entrar</button>
    </form>
  );
}
