import { useMemo, useState } from "react";
import { QUIZ, RATINGS } from "../data/quiz.js";

const ROUND = 5;
const KEY = "dp-quiz-queue";

const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Draw the next 5 questions from a shuffled queue kept in this browser,
// so players don't see a repeat until they've been through the whole bank.
function drawRound() {
  let queue = [];
  try { queue = JSON.parse(localStorage.getItem(KEY) || "[]").filter(i => i < QUIZ.length); } catch { /* storage unavailable */ }
  if (queue.length < ROUND) queue = [...queue, ...shuffle(QUIZ.map((_, i) => i).filter(i => !queue.includes(i)))];
  const picked = queue.slice(0, ROUND);
  try { localStorage.setItem(KEY, JSON.stringify(queue.slice(ROUND))); } catch { /* ignore */ }
  return picked.map(i => {
    const item = QUIZ[i];
    const order = shuffle(item.options.map((_, k) => k));
    return { ...item, options: order.map(k => item.options[k]), answer: order.indexOf(item.answer) };
  });
}

export default function NycQuiz() {
  const [round, setRound] = useState(() => drawRound());
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = round[index];

  const choose = k => {
    if (picked !== null) return;
    setPicked(k);
    if (k === q.answer) setScore(s => s + 1);
  };
  const next = () => {
    if (index + 1 >= ROUND) { setDone(true); return; }
    setIndex(i => i + 1); setPicked(null);
  };
  const again = () => { setRound(drawRound()); setIndex(0); setPicked(null); setScore(0); setDone(false); };
  const stars = useMemo(() => Array.from({ length: ROUND }, (_, i) => i < score), [score]);

  return (
    <section className="section" id="quiz" aria-labelledby="quiz-h">
      <div className="wrap quiz-wrap">
        <div className="stack">
          <span className="eyebrow">Just for fun</span>
          <h2 className="h2" id="quiz-h">How well do you know New York?</h2>
          <p className="lede">Five quick questions, rated out of 5. Every round pulls different questions, so play as many times as you like.</p>
        </div>

        <div className="card quiz" aria-live="polite">
          {!done ? (
            <>
              <div className="quiz-top">
                <span className="label">Question {index + 1} of {ROUND}</span>
                <span className="quiz-progress" aria-hidden="true">{round.map((_, i) => <i key={i} className={i < index ? "on" : i === index ? "now" : ""} />)}</span>
              </div>
              <h3 className="h4">{q.q}</h3>
              <div className="quiz-options">
                {q.options.map((opt, k) => {
                  const state = picked === null ? "" : k === q.answer ? " is-right" : k === picked ? " is-wrong" : " is-dim";
                  return (
                    <button key={opt} type="button" className={`quiz-option${state}`} onClick={() => choose(k)} disabled={picked !== null} aria-pressed={picked === k}>
                      <span className="key">{String.fromCharCode(65 + k)}</span>{opt}
                      {picked !== null && k === q.answer && <span className="mark" aria-label="correct answer">✓</span>}
                      {picked === k && k !== q.answer && <span className="mark" aria-label="your answer, incorrect">✕</span>}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <div className="quiz-feedback">
                  <p><strong>{picked === q.answer ? "Correct!" : "Not quite."}</strong> {q.why}</p>
                  <button type="button" className="btn btn--primary" onClick={next}>{index + 1 >= ROUND ? "See my rating" : "Next question"}</button>
                </div>
              )}
            </>
          ) : (
            <div className="quiz-result">
              <span className="label">Your NYC rating</span>
              <div className="quiz-score"><span className="num">{score}</span><span className="of">/ {ROUND}</span></div>
              <div className="quiz-stars" role="img" aria-label={`${score} out of ${ROUND} stars`}>{stars.map((on, i) => <span key={i} className={on ? "on" : ""}>★</span>)}</div>
              <p className="h4">{RATINGS[score]}</p>
              <div className="btn-row"><button type="button" className="btn btn--primary" onClick={again}>Play again with new questions</button></div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
