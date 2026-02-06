import { useApp } from "../context/AppContext";
import TaskCard from "../components/TaskCard";

export default function Kanban() {
  const { tasks } = useApp();
  const columns = ["todo", "progress", "review", "done"];

  return (
    <div className="kanban">
      {columns.map(col => (
        <div className="column" key={col}>
          <h4>{col.toUpperCase()}</h4>
          {tasks.filter(t => t.status === col)
            .map(t => <TaskCard key={t.id} task={t} />)}
        </div>
      ))}
    </div>
  );
}
