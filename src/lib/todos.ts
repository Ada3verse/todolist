import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Todo } from "@/types";

const todosRef = collection(db, "todos");

function toMillis(value: unknown): number {
  return value instanceof Timestamp ? value.toMillis() : 0;
}

/**
 * 로그인한 사용자의 할 일 목록을 실시간으로 구독.
 * uid 필터 + createdAt 정렬을 함께 쓰면 Firestore 복합 색인이 필요해지므로,
 * 정렬은 클라이언트에서 처리한다.
 */
export function subscribeTodos(uid: string, callback: (todos: Todo[]) => void) {
  const q = query(todosRef, where("uid", "==", uid));

  return onSnapshot(q, (snapshot) => {
    const todos = snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: data.uid,
        title: data.title,
        done: data.done,
        createdAt: toMillis(data.createdAt),
        updatedAt: toMillis(data.updatedAt),
      } satisfies Todo;
    });
    todos.sort((a, b) => b.createdAt - a.createdAt);
    callback(todos);
  });
}

export function addTodo(uid: string, title: string) {
  return addDoc(todosRef, {
    uid,
    title,
    done: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export function toggleTodo(id: string, done: boolean) {
  return updateDoc(doc(db, "todos", id), { done, updatedAt: serverTimestamp() });
}

export function updateTodoTitle(id: string, title: string) {
  return updateDoc(doc(db, "todos", id), { title, updatedAt: serverTimestamp() });
}

export function deleteTodo(id: string) {
  return deleteDoc(doc(db, "todos", id));
}
