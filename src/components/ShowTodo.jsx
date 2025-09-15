import React from "react";
import axios from "axios";

function ShowTodo({ todos, setTodos }) {
  const toggleDone = async (id) => {
    try {
      const res = await axios.patch(`http://localhost:3333/tasks/update/${id}`);
      setTodos((prev) =>
        prev.map((todo) =>
          todo._id === id ? { ...todo, isDone: res.data.task.isDone } : todo
        )
      );
    } catch (error) {
      console.error("Error toggling task:", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:3333/tasks/delete/${id}`);
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <ul className="mt-6 space-y-3">
      {todos.length === 0 ? (
        <p className="text-gray-500 text-center">No tasks yet. Add one 🎉</p>
      ) : (
        todos.map((todo) => (
          <li
            key={todo._id}
            className="flex items-start justify-between bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
          >
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={todo.isDone}
                onChange={() => toggleDone(todo._id)}
                className="mt-1 w-5 h-5 cursor-pointer accent-green-600"
              />
              <div>
                <h3
                  className={`${
                    todo.isDone
                      ? "line-through text-gray-400"
                      : "text-black font-semibold"
                  }`}
                >
                  {todo.title}
                </h3>
                <span className="text-xs text-gray-500">
                  📂 {todo.category}
                </span>
                {todo.description && (
                  <p className="text-sm text-gray-600 mt-1">
                    {todo.description}
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={() => deleteTodo(todo._id)}
              className="text-red-500 hover:text-red-700 text-lg"
            >
              ❌
            </button>
          </li>
        ))
      )}
    </ul>
  );
}

export default ShowTodo;
