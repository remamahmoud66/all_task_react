export default function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <li>
      
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />

     
      <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
        {todo.text}
      </span>

      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}