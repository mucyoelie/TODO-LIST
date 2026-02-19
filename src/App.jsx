import { useState, useEffect } from "react";
import { Plus,Trash } from "lucide-react";

function App() {
  const [todo, setTodo] = useState("");
  // Load from localStorage 
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage 
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add item
  const addTodo = () => {
    if (todo.trim() === "") return;

    setTodos([
      ...todos,
      { id: Date.now(), text: todo, completed: false },
    ]);

    setTodo("");
  };

  // Delete item
  const deleteTodo = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex justify-center items-start pt-20 bg-gray-100 font-raleway">
      <div className="bg-white p-10 rounded-xl shadow-md w-full max-w-xl">
      <h1 className="text-center text-5xl font-bold text-gray-500 mb-8 font-poppins">Todos</h1>

      {/* Input */}
      <div className="flex items-center bg-white shadow-md rounded-full px-5 py-3 mb-6">
        <input
          type="text"
          placeholder="Add an item..."
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          className="flex-1 outline-none"
        />
        <button onClick={addTodo} className="bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-green-600">
           <Plus size={20} />
        </button>
      </div>

      {/* Todo List */}
      <ul className="space-y-4">
        {todos.map((item) => (
          <li key={item.id} className="flex items-center justify-between bg-gray-50 py-3 px-4 rounded-xl shadow font-raleway">
            <div className="flex items-center gap-3">
              <input type="checkbox" />
              <span>{item.text}</span>
            </div>
            <button onClick={() => deleteTodo(item.id)}>
               <Trash size={20} bg-red-600/>
            </button>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}

export default App;
