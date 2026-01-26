import { useEffect, useState } from "react";
import { getProjects, createProject, deleteProject } from "../services/api";
import ProjectCard from "../components/ProjectCard";
import Modal from "../components/Modal";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  const addProject = async () => {
    const p = await createProject({
      title,
      status: "Activo",
      priority: "Alta",
      progress: 0,
    });
    setProjects([...projects, p]);
    setOpen(false);
  };

  const remove = async id => {
    await deleteProject(id);
    setProjects(projects.filter(p => p._id !== id));
  };

  return (
    <>
      <button onClick={() => setOpen(true)}>➕ Nuevo Proyecto</button>

      {projects.map(p => (
        <ProjectCard key={p._id} project={p} onDelete={remove} />
      ))}

      <Modal open={open} onClose={() => setOpen(false)}>
        <h3>Nuevo Proyecto</h3>
        <input placeholder="Título" onChange={e=>setTitle(e.target.value)} />
        <button onClick={addProject}>Guardar</button>
      </Modal>
    </>
  );
}
