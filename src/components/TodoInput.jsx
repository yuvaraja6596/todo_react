
import React, { useState } from "react";

export default function TodoInput({ addTodo }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    addTodo(input);
    setInput("");
  };

  return (
    <div className="flex gap-2">
      <input
        className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task..."
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600 cursor-pointer"
      >
        Add
      </button>
    </div>
  );
}