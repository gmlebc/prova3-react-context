import { useState } from "react";
import { useTask } from "../context/TaskContext";

export default function AddTask({ categoryId }: { categoryId: number }) {
  const { addTask } = useTask();
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (text.trim()) {
      addTask(categoryId, text);
      setText("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Nova tarefa" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">Adicionar</button>
    </form>
  );
}
