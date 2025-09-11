import { useEffect, useState } from "react"
import {addToLocalStorage, getAllFromLocalStorage, clearAllLocalStorage, removeFromLocalStorage} from "./utils.ts"

type Todo = {
  id: number;
  text: string;
  done: boolean;
  createdAt: number;
};

function useCustomStateHook() {
  const [todos, setTodos] = useState<Todo[]>(getAllFromLocalStorage())
  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  
  return [todos, setTodos] as const
}

function App() {
  const [descriptionInput, setDescriptionInput] = useState<string>("")
  const [todos, setTodos] = useCustomStateHook();

  function handleSetLocalStorage(e: React.FormEvent) {
    e.preventDefault();
    addToLocalStorage(descriptionInput);
    setTodos(prev => [...prev, {id: Date.now(), text: descriptionInput, createdAt: Date.now(), done: false}, ]);
    setDescriptionInput("");
  }

  function handleClearAll() {
    clearAllLocalStorage()
  }

  function handleEdit(id: number){
    setTodos((todos) => {
      let updated = todos.map((item => (item.id === id) ? { ...item, done: !item.done } : item))
      return updated
    })
  }

  function handleClear(id: number) {
    setTodos((todos) => {
      let updated = todos.filter(todo => todo.id !== id)
      return updated
    });
    
  }

  return (
    <div>
      <div>
        <form onSubmit={handleSetLocalStorage}>
            <input required value={descriptionInput} onChange={(e) => setDescriptionInput(e.target.value)} placeholder="Tarefa" />
            <button type="submit">Click</button>
        </form>
      </div>
      <div>
        <form>  
            <button onClick={handleClearAll}>Clear</button>
        </form>
      </div>

      <div>
        {todos.map((item, key) => (
          <div key={key} className={`${item.done === true ? "bg-red-600" : "bg-amber-50"}`} >
            {item.text}
            <button onClick={() => handleEdit(item.id)}>done</button>
            <button onClick={() => handleClear(item.id)}>delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
