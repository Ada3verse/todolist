"use client";

import { useTodos } from "@/hooks/useTodos";
import TodoItem from "@/components/TodoItem";

export default function TodoList() {
  const { todos, loading } = useTodos();

  if (loading) return <p>불러오는 중...</p>;
  if (todos.length === 0) return <p>할 일이 없습니다.</p>;

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
