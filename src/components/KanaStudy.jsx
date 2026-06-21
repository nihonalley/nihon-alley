import { useState } from "react";

const kanaPractice = [
  { kana: "あ", romaji: "a" },
  { kana: "い", romaji: "i" },
  { kana: "う", romaji: "u" },
  { kana: "え", romaji: "e" },
  { kana: "お", romaji: "o" },
  { kana: "か", romaji: "ka" },
  { kana: "き", romaji: "ki" },
  { kana: "く", romaji: "ku" },
  { kana: "け", romaji: "ke" },
  { kana: "こ", romaji: "ko" },
];

export default function KanaStudy() {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const current = kanaPractice[index];

  function nextCard() {
    setShowAnswer(false);
    setIndex((prev) => (prev + 1) % kanaPractice.length);
  }

  function prevCard() {
    setShowAnswer(false);
    setIndex((prev) =>
      prev === 0 ? kanaPractice.length - 1 : prev - 1
    );
  }

  return (
    <main className="app-page">
      <section className="page-card">
        <h1>Kana Reading Practice</h1>
        <p>Try reading the kana first, then reveal the answer.</p>

        <div className="practice-card">
          <div className="big-kana">{current.kana}</div>

          {showAnswer ? (
            <div className="answer-text">{current.romaji}</div>
          ) : (
            <button className="btn" onClick={() => setShowAnswer(true)}>
              Show Answer
            </button>
          )}
        </div>

        <div className="card-actions">
          <button className="btn" onClick={prevCard}>
            Previous
          </button>
          <button className="btn" onClick={nextCard}>
            Next
          </button>
        </div>
      </section>
    </main>
  );
}