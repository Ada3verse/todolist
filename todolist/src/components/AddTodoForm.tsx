"use client";

import { type FormEvent, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { addTodo } from "@/lib/todos";

export default function AddTodoForm() {
  const { user } = useAuth();
  const [title, setTitle] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user || !title.trim()) return;

    await addTodo(user.uid, title.trim());
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button type="submit">추가</button>
    </form>
  );
}
