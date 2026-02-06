export default function TaskCard({ task }) {
  return (
    <div className="task">
      <strong>{task.title}</strong>
      <small>{task.priority}</small>
    </div>
  );
}
