function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo)}
      />

      <span className="todo-title">{todo.title}</span>

      <div className="todo-actions">
        <button className="edit-btn" onClick={() => onEdit(todo)}>
          Edit
        </button>

        <button className="delete-btn" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
