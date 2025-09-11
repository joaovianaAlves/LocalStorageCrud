type Todo = {
  id: number;
  text: string;
  done: boolean;
  createdAt: number;
};

export function addToLocalStorage(text: string) {
    let todos: Todo[] = []
    try {
        todos = JSON.parse(localStorage.getItem("todos") || "[]");
         if (!Array.isArray(todos)) todos = [];
    } catch(error) {
        console.log(error)
    }
    const newTodo: Todo = {
        id: Date.now(),
        text,
        done: false,
        createdAt: Date.now(),
    }
    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
    console.log(`Saved todo: ${JSON.stringify(newTodo)}`);
}

export function removeFromLocalStorage(id: number) {
    let todos = localStorage.getItem("todos")
    if(!todos) return []
    let arr: Todo[] = JSON.parse(todos) || [];
    try {
        arr = arr.filter((item) => item.id !== id);
        localStorage.setItem("todos", JSON.stringify(arr));
        return arr
    } catch (error){
        console.log(error);
    }
}

export function clearAllLocalStorage() {
    localStorage.clear();
    console.log("Local storage cleared")
}

export function getFromLocalStorage(key: string) {
    try {
        let item = localStorage.getItem(key);
        return item ? JSON.parse(item) : undefined
    } catch (error) {
        console.log(error)
    }
}

export function getAllFromLocalStorage() {
    let todosRaw = localStorage.getItem("todos")
    if (!todosRaw) return [];
    try {
        const parsed: Todo[] = JSON.parse(todosRaw);
        if (!Array.isArray(parsed)) return [];

        const todos: Todo[] = parsed.filter((todo: any) =>
            typeof todo.id === "number" &&
            typeof todo.text === "string" &&
            typeof todo.done === "boolean" &&
            typeof todo.createdAt === "number"
        );
        return todos;
    } catch (error) {
        console.error("Failed to parse todos:", error);
        return [];
    }
}