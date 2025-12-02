import { useTask } from "../context/TaskContext";
import TaskList from "./TaskList";
import AddTask from "./AddTask";

export default function CategoryList() {
  const { categories } = useTask();

  return (
    <div className="categoria">
      <h2>Categorias</h2>
      {categories.map(cat => (
        <div key={cat.id} >
          <h3>{cat.name}</h3>
          <AddTask categoryId={cat.id} />
          <TaskList categoryId={cat.id} />
        </div>
      ))}
    </div>
  );
}
