export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="task-card">
      <strong>{task.title}</strong>
      <p>{task.description}</p>
      <small>{task.priority}</small>

      <div>
        <button onClick={() => onEdit(task)}>Editar</button>
        <button onClick={() => onDelete(task._id)}>Eliminar</button>
      </div>
    </div>
  );
}
