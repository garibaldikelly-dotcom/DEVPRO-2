import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Kanban from "./pages/Kanban";
import Projects from "./pages/Projects";
import Team from "./pages/Team";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

function Layout() {
  const { user } = useApp();
  const [view, setView] = useState("dashboard");

  if (!user) return <Login />;

  return (
    <div className="app">
      <Sidebar setView={setView} />
      <main>
        <Topbar />
        {view === "dashboard" && <Dashboard />}
        {view === "kanban" && <Kanban />}
        {view === "projects" && <Projects />}
        {view === "team" && <Team />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  );
}
