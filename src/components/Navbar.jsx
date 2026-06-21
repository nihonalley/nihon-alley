import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/kana">Kana</Link>
      <Link to="/vocabulary">Vocabulary</Link>
      <Link to="/grammar">Grammar</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}