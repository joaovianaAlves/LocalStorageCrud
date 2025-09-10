import { useState } from "react"
import {addToLocalStorage, getFromLocalStorage} from "./utils.ts"

function App() {
  const [keyInput, setKeyInput] = useState<string>("");
  const [valueInput, setValueInput] = useState<string>("");

  function handleSetLocalStorage(e: React.FormEvent) {
    e.preventDefault();
    if (!keyInput) return
    addToLocalStorage(keyInput, valueInput);
    setKeyInput("");
    setValueInput("");
  }

  return (
    <div>
      <form onSubmit={handleSetLocalStorage}>
        <input value={keyInput} onChange={(e) => setKeyInput(e.target.value)} placeholder="Digite seu nome" />
        <input value={valueInput} onChange={(e) => setValueInput(e.target.value)} placeholder="Digite sua idade" />
        <button type="submit">Click</button>
      </form>
      <div>

      </div>
    </div>
  )
}

export default App
