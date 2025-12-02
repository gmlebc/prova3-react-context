import { useState } from "react";
import { useTask } from "../context/TaskContext";

export default function AddCategory() {
  const { addCategory } = useTask();
  const [name, setName] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim()) {
      addCategory(name);
      setName("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crie sua Categoria</h2>
      <input type="text" placeholder="Nome da categoria" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Adicionar</button>
    </form>
  );
}
