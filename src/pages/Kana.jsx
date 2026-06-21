import { Link } from "react-router-dom";

export default function Kana() {
  return (
    <main className="app-page">
      <section className="hero">
        <h1>Kana Study</h1>
        <p>Learn Hiragana and Katakana with Alley before taking the quiz.</p>

        <div>
          <Link className="btn" to="/kana/practice">Reading Practice</Link>
          <Link className="btn" to="/kana/quiz">Take Quiz</Link>
        </div>
      </section>
    </main>
  );
}