
import React, { useState, useEffect } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export default function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText } : t
      )
    );
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-6 w-96">
        <h2 className="text-2xl font-bold text-center mb-4">Todo App</h2>

        <TodoInput addTodo={addTodo} />

        <div className="flex justify-between mt-4">
          <button onClick={() => setFilter("all")} className="btn px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm cursor-pointer">All</button>
          <button onClick={() => setFilter("completed")} className="btn px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm cursor-pointer">Completed</button>
          <button onClick={() => setFilter("pending")} className="btn px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm cursor-pointer">Pending</button>
        </div>

        <TodoList
          todos={filteredTodos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />
      </div>
    </div>
  );
}