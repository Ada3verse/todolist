import AddTodoForm from "@/components/AddTodoForm";
import AuthGuard from "@/components/AuthGuard";
import LogoutButton from "@/components/LogoutButton";
import TodoList from "@/components/TodoList";

export default function TodosPage() {
  return (
    <AuthGuard>
      <main className="page">
        <header className="page-header">
          <h1>할 일 목록</h1>
          <LogoutButton />
        </header>
        <AddTodoForm />
        <TodoList />
      </main>
    </AuthGuard>
  );
}
