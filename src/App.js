import { useState } from "react";

export default function App() {
  const [todo, setTodo] = useState({ task: "", status: false });
  const [todos, setTodos] = useState([]);

  const handleAddTodo = () => {
    setTodos((prev) => [...prev, todo]);
    setTodo({ task: "", status: false });
  };

  const changeTodoStatus = (todo) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.task === todo.task ? { ...t, status: !todo.status } : t
      )
    );
  };

  const deleteTodo = (todo) => {
    setTodos((prev) => prev.filter((t) => t.task !== todo.task));
  };

  return (
    <div className="space-y-4 max-w-2xl w-full mx-auto my-12">
      <div className="flex gap-2 items-center">
        <input
          value={todo.task}
          onChange={(event) =>
            setTodo({ task: event.target.value, status: false })
          }
          placeholder="Add Todo"
          className="p-2 border border-gray-200 rounded-md w-full"
        />
        <button
          type="button"
          onClick={handleAddTodo}
          className="w-24 bg-sky-400 p-2 rounded-md text-white font-semibold"
        >
          Submit
        </button>
      </div>
      <div className="flex flex-col gap-2">
        {todos.map((todo, idx) => (
          <div
            key={idx}
            className="p-2 w-full border border-gray-100 rounded-md flex justify-between"
          >
            <p>{todo.task}</p>
            <div className="flex gap-2">
              <button
                className="p-1 bg-blue-400 rounded text-sm text-white"
                onClick={() => changeTodoStatus(todo)}
              >
                {todo.status ? "Completed" : "Not done"}
              </button>
              <button
                onClick={() => deleteTodo(todo)}
                className="p-1 bg-red-700 rounded text-sm text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
