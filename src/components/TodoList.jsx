import React, { useState, useEffect } from "react";
import axios from "axios";
import AddTodo from "./AddTodo";
import ShowTodo from "./ShowTodo";

function TodoList() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await axios.get("http://localhost:3333/tasks/get");
        setTodos(res.data.tasks);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTodos();
  }, []);

  return (
    <section className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-2">My Todo List </h1>
      <p className="text-gray-500 text-center mb-6">
        Organize your day and stay productive
      </p>

      <AddTodo setTodos={setTodos} />
      <ShowTodo todos={todos} setTodos={setTodos} />
    </section>
  );
}

export default TodoList;
