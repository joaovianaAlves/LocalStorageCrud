import { useEffect, useState } from "react"
import { addToLocalStorage, getAllFromLocalStorage, clearAllLocalStorage } from "./utils.ts"
import { FiAlignLeft, FiCheck, FiTrash2 } from "react-icons/fi";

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
    setTodos((todos) => {
      clearAllLocalStorage()
      return todos
    })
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
  <div className="flex w-screen h-screen items-center justify-center bg-[#394049]">
    <div className="flex flex-col w-full max-w-lg h-[80vh] p-10 gap-6 rounded-3xl shadow-2xl bg-[#2A3036]">
      <h1 className="text-gray-400 text-5xl">Todo List</h1>
      <form onSubmit={handleSetLocalStorage} className="w-full">
        <div className="relative">
          <FiAlignLeft className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
          <input
            required
            value={descriptionInput}
            onChange={(e) => setDescriptionInput(e.target.value)}
            placeholder="Add a Task..."
            className="w-full h-[56px] pl-12 pr-2 rounded-2xl bg-[#31373E] text-2xl text-gray-100 placeholder-gray-400 shadow-md focus:outline-none"
          />
        </div>
      </form>

      <div className="flex-1 overflow-auto-y flex flex-col gap-3 w-full">
        {todos.map((item) => (
          <div
            key={item.id}
            className={`flex justify-between items-center px-4 py-3 rounded-2xl
            ${item.done ? "bg-green-900 text-white" : "bg-[#3E4550] text-gray-200 hover:bg-[#4A525F]"}`}
          >
  
            <div className="flex items-center gap-2 relative  min-w-0">
              <input type="checkbox"
                onClick={() => handleEdit(item.id)}
                className="z-10 appearance-none w-5 h-5 border border-gray-400 rounded shrink-0 cursor-pointer"
              />
              <FiCheck className={`absolute pl-1 ${item.done ? "opacity-100" : "opacity-0"}`}/>
              <span className={`${item.done ? "line-through" : ""} text-lg truncate`}>
                {item.text}
              </span>
            </div>
              <button
                onClick={() => handleClear(item.id)}
                className="focus:outline-none hover:text-red-400 transition cursor-pointer"
              >
                <FiTrash2 size={20}/>
              </button>
          </div>
        ))}
      </div>

    </div>
  </div>
);
}

export default App
