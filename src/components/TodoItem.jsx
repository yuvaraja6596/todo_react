import React from "react";

export default function TodoItem({ todo, deleteTodo, toggleTodo, editTodo }) {
  return (
    <li className="flex justify-between items-center bg-gray-50 p-3 rounded-lg shadow-sm">
      
      <span
        onClick={() => toggleTodo(todo.id)}
        className={`flex-1 cursor-pointer ${
          todo.completed ? "line-through text-gray-400"  : ""
        }`}
      >
        {todo.text}
      </span>

      <div className="flex gap-2 ml-2">
        <button
          onClick={() => {
            const newText = prompt("Edit task:", todo.text);
            if (newText) editTodo(todo.id, newText);
          }}
          className="text-yellow-500 hover:scale-110"
        >
          ✏️
        </button>

        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500 hover:scale-110"
        >
          ❌
        </button>
      </div>
    </li>
  );
}