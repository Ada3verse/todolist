"use client";

import { useState } from "react";
import { deleteTodo, toggleTodo, updateTodoTitle } from "@/lib/todos";
import type { Todo } from "@/types";

export default function TodoItem({ todo }: { todo: Todo }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  async function handleToggle() {
    await toggleTodo(todo.id, !todo.done);
  }

  async function handleSave() {
    if (title.trim() && title !== todo.title) {
      await updateTodoTitle(todo.id, title.trim());
    }
    setEditing(false);
  }

  async function handleDelete() {
    await deleteTodo(todo.id);
  }

  return (
    <li className={`todo-item ${todo.done ? "done" : ""}`}>
      <input type="checkbox" checked={todo.done} onChange={handleToggle} />
      {editing ? (
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          autoFocus
        />
      ) : (
        <span onDoubleClick={() => setEditing(true)}>{todo.title}</span>
      )}
      <button onClick={handleDelete}>삭제</button>
    </li>
  );
}
