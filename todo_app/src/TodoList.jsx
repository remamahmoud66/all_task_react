import { useState } from 'react';
import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, onAdd, onDelete, onToggle }) {
  const [text, setText] = useState('');

  const doneCount = todos.filter((todo) => todo.done).length;

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === '') return;
    onAdd(text);
    setText('');
  }

  return (
    <div className="card">
      <span className="bow">🎀</span>
      <h1 className="title">My Todos</h1>
      <p className="subtitle">{doneCount} of {todos.length} done 💖</p>

      <form className="add-form" onSubmit={handleSubmit}>
        <input
          className="add-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind, babe?"
        />
        <button type="submit" className="btn">Add</button>
      </form>

      {todos.length === 0 && <p className="empty">No tasks yet 🌸 enjoy your day!</p>}

      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </div>
  );
}