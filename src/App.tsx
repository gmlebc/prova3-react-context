import AddCategory from "./components/AddCategory";
import CategoryList from "./components/CategoryList";
import "./App.css";


export default function App() {
  return (
    <div style={{ width: 400, margin: "0 auto" }}>
      <h1 >Gerenciador de Tarefas</h1>
      <AddCategory />
      <CategoryList />
    </div>
  );
}
