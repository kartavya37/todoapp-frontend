import React, { useState } from "react";
import axios from "axios";
import { categories } from "./categories";

function AddTodo({ setTodos }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Study");

  const handleAddTodo = async () => {
    if (title.trim() === "") return;

    try {
      const res = await axios.post("http://localhost:3333/tasks/create", {
        title,
        description,
        category,
      });

      setTodos((prev) => [res.data.task, ...prev]);
      setTitle("");
      setDescription("");
      setCategory("Study");
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  return (
    <div className="flex flex-col gap-3 bg-white shadow-md rounded-lg p-4">
      <input
        type="text"
        className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        placeholder="What’s on your mind?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        placeholder="Add a description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="flex gap-3 items-center">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg"
        >
          {categories.map((cat, idx) => (
            <option value={cat} key={idx}>
              {cat}
            </option>
          ))}
        </select>

        <button
          className="rounded-lg px-4 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          onClick={handleAddTodo}
        >
          ➕ Add Task
        </button>
      </div>
    </div>
  );
}

export default AddTodo;
