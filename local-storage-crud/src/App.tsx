import { useState } from "react"
import {addToLocalStorage, getFromLocalStorage, getAllFromLocalStorage, clearAllLocalStorage} from "./utils.ts"

function App() {
  const [keyInput, setKeyInput] = useState<string>("")
  const [idadeInput, setIdadeInput] = useState<string | number>("")
  const [pesoInput, setPesoInput] = useState<string | number>("")
  const [values, setValues] = useState<{ key: string; idade?: string | number; peso?: string | number }[]>(() => getAllFromLocalStorage())

  function handleSetLocalStorage(e: React.FormEvent) {
    e.preventDefault();
    if (!keyInput) return
    const task = {
      idade: idadeInput,
      peso: pesoInput,
    }
    addToLocalStorage(keyInput, task);
    setValues(getAllFromLocalStorage())
    setKeyInput("");
    setPesoInput("");
    setIdadeInput("");
  }

  function handleClear() {
    clearAllLocalStorage();
    setValues(getAllFromLocalStorage())
  }

  return (
    <div>
      <form onSubmit={handleSetLocalStorage}>
        <input required value={keyInput} onChange={(e) => setKeyInput(e.target.value)} placeholder="Digite seu nome" />
        <input required value={idadeInput} onChange={(e) => setIdadeInput(e.target.value)} placeholder="Digite sua idade" />
        <input required value={pesoInput} onChange={(e) => setPesoInput(e.target.value)} placeholder="Digite seu peso" />
        <button onClick={handleClear}>Clear</button>
        <button type="submit">Click</button>
      </form>
      <div>
        {values.map((item, key) => (
          <p key={key}>{item.key}:{item.idade ?? " - "}/{item.peso ?? " - "}</p>
        ))}
      </div>
    </div>
  )
}

export default App
