import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router';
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
    <div className="app">
      <nav className="nav">
        <span className="logo">🎀 Pinky Todos</span>
        {/* NavLink: زي Link، بس بيحط class "active" على الصفحة اللي إنتِ فيها */}
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/todos">Todo List</NavLink>
        </div>
      </nav>

      <main>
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
      </main>
    </div>
  );
}