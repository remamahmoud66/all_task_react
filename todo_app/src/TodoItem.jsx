export default function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <li className={todo.done ? 'todo-item done' : 'todo-item'}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      <button className="delete-btn" onClick={() => onDelete(todo.id)} aria-label="Delete">
        ✕
      </button>
    </li>
  );
}