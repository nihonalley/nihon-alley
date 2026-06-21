import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <h1>Nihon Alley</h1>
        <p>
          Learn Japanese with Alley, a curious cat preparing for her next
          adventure in Japan.
        </p>

        <div className="button-row">
          <Link className="btn" to="/kana">Start with Kana</Link>
          <Link className="btn" to="/about">Meet Alley</Link>
        </div>
      </section>
    </main>
  );
}