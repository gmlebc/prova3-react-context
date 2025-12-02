import { useTask } from "../context/TaskContext";

export default function TaskList({ categoryId }: { categoryId: number }) {
  const { tasks, toggleTask } = useTask();
  const filtered = tasks.filter(t => t.categoryId === categoryId);

  return (
    <ul>
      {filtered.map(task => (
        <li key={task.id}>
          <label>
            <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
            {task.text} {task.completed ? "(Concluída)" : "(Pendente)"}
          </label>
        </li>
      ))}
    </ul>
  );
}
