import { Link } from 'react-router';

export default function Home() {
  return (
    <div>
      <h1>Welcome 👋</h1>
      <p>This is my Todo List app built with React.</p>
      <Link to="/todos">Go to my tasks →</Link>
    </div>
  );
}