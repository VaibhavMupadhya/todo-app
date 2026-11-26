import { useState, useEffect } from "react";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import {
  getTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoService";

import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks when the app loads
  const fetchTodos = async () => {
    try {
      setError("");

      const data = await getTodos();

      setTodos(data);
    } catch (err) {
      setError("Unable to connect to the backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add task
  const handleAdd = async (title) => {
    try {
      const newTodo = await addTodo(title);

      setTodos((prev) => [...prev, newTodo]);
    } catch (err) {
      setError("Could not add task.");
      console.error(err);
    }
  };

  // Toggle completed status
  const handleToggle = async (todo) => {
    try {
      const updated = {
        ...todo,
        completed: !todo.completed,
      };

      const result = await updateTodo(todo.id, updated);

      setTodos((prev) =>
        prev.map((item) => (item.id === result.id ? result : item)),
      );
    } catch (err) {
      setError("Could not update task.");
      console.error(err);
    }
  };

  // Edit task
  const handleEdit = async (todo) => {
    const newTitle = window.prompt("Edit your task:", todo.title);

    if (newTitle === null || !newTitle.trim()) return;

    try {
      const updated = {
        ...todo,
        title: newTitle.trim(),
      };

      const result = await updateTodo(todo.id, updated);

      setTodos((prev) =>
        prev.map((item) => (item.id === result.id ? result : item)),
      );
    } catch (err) {
      setError("Could not edit task.");
      console.error(err);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTodo(id);

      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      setError("Could not delete task.");
      console.error(err);
    }
  };

  // Filter tasks
  const filteredTodos = todos.filter((todo) => {
    if (filter === "pending") return !todo.completed;

    if (filter === "completed") return todo.completed;

    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;

  const pendingCount = todos.length - completedCount;

  return (
    <div className="app-container">
      <div className="todo-card">
        <header>
          <h1>My To-Do List</h1>
          <p>Organize your day, one task at a time.</p>
        </header>

        <div className="stats">
          <div>
            <h2>{todos.length}</h2>
            <span>Total Tasks</span>
          </div>

          <div>
            <h2>{pendingCount}</h2>
            <span>Pending</span>
          </div>

          <div>
            <h2>{completedCount}</h2>
            <span>Completed</span>
          </div>
        </div>

        <TodoForm onAdd={handleAdd} />

        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}>
            All
          </button>

          <button
            className={filter === "pending" ? "active" : ""}
            onClick={() => setFilter("pending")}>
            Pending
          </button>

          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}>
            Completed
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p className="empty-message">Loading tasks...</p>
        ) : (
          <TodoList
            todos={filteredTodos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}

        <footer>Built with React, Spring Boot and MongoDB</footer>
      </div>
    </div>
  );
}

export default App;
