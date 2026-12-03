import { Link } from 'react-router';

export default function Home() {
  return (
    <div className="card home">
      <span className="bow">🎀</span>
      <h1 className="title">Hello, Lovely!</h1>
      <p className="subtitle">Organize your day the cute way ✨</p>
      <Link to="/todos" className="btn">Go to my tasks 💕</Link>
    </div>
  );
}