"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { subscribeTodos } from "@/lib/todos";
import type { Todo } from "@/types";

export function useTodos() {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Todo[] | null>(null);

  useEffect(() => {
    if (!user) return;

    return subscribeTodos(user.uid, setTodos);
  }, [user]);

  return { todos: todos ?? [], loading: !!user && todos === null };
}
