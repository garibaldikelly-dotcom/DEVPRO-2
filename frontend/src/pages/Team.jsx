import { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask } from "../services/api";
import TaskCard from "../components/TaskCard";
import Modal from "../components/Modal";

export default function Kanban() {
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  const addTask = async () => {
    const t = await createTask({
      title,
      status: "todo",
      priority: "Media",
    });
    setTasks([...tasks, t]);
    setOpen(false);
  };

  const remove = async id => {
    await deleteTask(id);
    setTasks(tasks.filter(t => t._id !== id));
  };

  return (
    <>
      <button onClick={() => setOpen(true)}>➕ Nueva Tarea</button>

      {tasks.map(t => (
        <TaskCard key={t._id} task={t} onDelete={remove} />
      ))}

      <Modal open={open} onClose={() => setOpen(false)}>
        <h3>Nueva Tarea</h3>
        <input placeholder="Título" onChange={e=>setTitle(e.target.value)} />
        <button onClick={addTask}>Guardar</button>
      </Modal>
    </>
  );
}

