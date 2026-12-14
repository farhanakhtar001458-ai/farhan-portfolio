// Main App Component
// Simplicity: Composes components, handles errors

import { useToast } from "./hooks";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import ToastContainer from "./components/Toast";

export default function App() {
  const { show: showToast } = useToast();

  return (
    <div className="container">
      <header className="header">
        <h1>Todos</h1>
      </header>
      <TodoForm onError={(err: Error) => showToast(err.message || "Operation failed", "error")} />
      <TodoList />
      <ToastContainer />
    </div>
  );
}