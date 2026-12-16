import { useEffect, useState } from "react";
import StepPicker from "./StepPicker.jsx";
import "./App.css";

// Values that never change can live outside the component.
const STORAGE_KEY = "react-starter-count";
const STEP_SIZES = [1, 5, 10];
const MILESTONES = [10, 25, 50, 100];

// Read the saved count once. If nothing is saved (or it looks wrong), start at 0.
function loadSavedCount() {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isSafeInteger(saved) && saved > 0 ? saved : 0;
  } catch {
    return 0;
  }
}

export default function App() {
  // Passing a function to useState is a "lazy initializer":
  // React only calls it on the first render, not on every update.
  const [count, setCount] = useState(loadSavedCount);
  const [step, setStep] = useState(1);

  // useEffect runs after React updates the screen.
  // The [count] list means: run this again only when count changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(count));
    } catch {
      // The counter still works when the browser blocks storage.
    }
  }, [count]);

  // Derived values: worked out from state on every render, so they never get out of sync.
  const reachedMilestones = MILESTONES.filter((milestone) => count >= milestone);
  const latestMilestone = reachedMilestones[reachedMilestones.length - 1];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href={import.meta.env.BASE_URL} aria-label="Basic Clicker Project home">
          <span className="brand-mark">R</span>
          <span>Basic Clicker Project</span>
        </a>
        <span className="topbar-note">
          <span className="status-dot" />
          Your first interactive app
        </span>
      </header>

      <main className="hero">
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">YOUR FIRST REACT PROJECT</p>
          <h1 id="page-title">
            Small steps.
            <br />
            <span>Real progress.</span>
          </h1>
          <p className="intro-copy">
            You just made a page that can remember things. Try the counter and
            watch React update the screen for you.
          </p>
          <ul className="concept-list">
            <li className="concept-note">
              <span className="concept-icon" aria-hidden="true">
                {"{ }"}
              </span>
              <p>
                <strong>React idea:</strong> changing state updates what you
                see.
              </p>
            </li>
            <li className="concept-note">
              <span className="concept-icon" aria-hidden="true">
                ±
              </span>
              <p>
                <strong>More state:</strong> the step size is its own piece of
                state, and "Minus one" is disabled at 0 because of it.
              </p>
            </li>
            <li className="concept-note">
              <span className="concept-icon" aria-hidden="true">
                ↻
              </span>
              <p>
                <strong>useEffect:</strong> after each change the count is saved,
                so a reload brings it back.
              </p>
            </li>
            <li className="concept-note">
              <span className="concept-icon" aria-hidden="true">
                ★
              </span>
              <p>
                <strong>Derived values:</strong> the milestone message is worked
                out from the count, and only shows when there is one.
              </p>
            </li>
            <li className="concept-note">
              <span className="concept-icon" aria-hidden="true">
                &lt;/&gt;
              </span>
              <p>
                <strong>Props:</strong> the step picker is its own component.
                App passes it the steps and what to do on a click.
              </p>
            </li>
          </ul>
        </section>

        <section className="counter-card" aria-labelledby="counter-title">
          <div className="card-topline">
            <p className="card-label">LIVE COUNTER</p>
            <span className="live-indicator">
              <span className="status-dot" />
              LIVE
            </span>
          </div>
          <h2 id="counter-title">Count your clicks</h2>
          <div className="count-display" aria-live="polite">
            <span className="count-number">{count}</span>
            <span className="count-caption">
              {count === 1 ? "click so far" : "clicks so far"}
            </span>
            {/* Conditional rendering: && only shows the part on the right when the left is true. */}
            {latestMilestone && (
              <span className="milestone">
                <span aria-hidden="true">★</span> Milestone: {latestMilestone}{" "}
                clicks!
              </span>
            )}
          </div>

          <p className="step-label">
            Step size
          </p>
          <StepPicker
            steps={STEP_SIZES}
            selectedStep={step}
            onSelectStep={setStep}
          />

          <button
            className="add-button"
            onClick={() => setCount((currentCount) => currentCount + step)}
          >
            Add {step} <span aria-hidden="true">+</span>
          </button>
          <div className="secondary-actions">
            <button
              className="reset-button"
              // Math.max keeps the count from going below 0.
              onClick={() =>
                setCount((currentCount) => Math.max(0, currentCount - 1))
              }
              disabled={count === 0}
            >
              Minus one
            </button>
            <button
              className="reset-button"
              onClick={() => setCount(0)}
              disabled={count === 0}
            >
              Reset counter
            </button>
          </div>
          <p className="card-hint">Go on, give it a try.</p>
        </section>
      </main>

      <footer className="footer">
        Made with <span aria-label="love">♥</span> and React
      </footer>
    </div>
  );
}
