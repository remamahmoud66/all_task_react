import { useState } from 'react';
import { Routes, Route, Link } from 'react-router';
import Home from './Home.jsx';
import TodoList from './TodoList.jsx';

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', done: false },
  ]);

  function addTodo(text) {
    const newTodo = { id: Date.now(), text: text, done: false };
    setTodos([...todos, newTodo]);
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  return (
    <div>
      {/* Link: زي <a> بس ما بيعمل reload للصفحة */}
      <nav>
        <Link to="/">Home</Link> | <Link to="/todos">Todo List</Link>
      </nav>

      {/* Routes: كل Route بيقول: إذا الرابط هيك، اعرض هاد المكون */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/todos"
          element={
            <TodoList
              todos={todos}
              onAdd={addTodo}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
            />
          }
        />
      </Routes>
    </div>
  );
}