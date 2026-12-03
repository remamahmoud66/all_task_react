import { useState } from 'react';
import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, onAdd, onDelete, onToggle }) {
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();            
    if (text.trim() === '') return; 
    onAdd(text);                    
    setText('');                    
  }

  return (
    <div>
      <h1>My Todos</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New task..."
        />
        <button type="submit">Add</button>
      </form>

      {todos.length === 0 && <p>No tasks yet 🎉</p>}

      
      <ul>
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