import { createContext, useContext, useState, ReactNode } from "react";

type Task = {
  id: number;
  text: string;
  completed: boolean;
  categoryId: number;
};

type Category = {
  id: number;
  name: string;
};

type TaskContextType = {
  categories: Category[];
  tasks: Task[];
  addCategory: (name: string) => void;
  addTask: (categoryId: number, text: string) => void;
  toggleTask: (id: number) => void;
};

const TaskContext = createContext<TaskContextType>({} as TaskContextType);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  function addCategory(name: string) {
    setCategories([...categories, { id: Date.now(), name }]);
  }

  function addTask(categoryId: number, text: string) {
    setTasks([...tasks, { id: Date.now(), text, completed: false, categoryId }]);
  }

  function toggleTask(id: number) {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  return (
    <TaskContext.Provider value={{ categories, tasks, addCategory, addTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTask() {
  return useContext(TaskContext);
}
