import { useState, useCallback, useEffect } from "react";
import RestartButton from "./components/RestartButton";
import Results from "./components/Results";
import UserTyping from "./components/UserTyping";
import useEngine from "./hooks/useEngine";
import type { TimerOption } from "./hooks/useEngine";
import type { TypingMode } from "./hooks/useWords";
import { calculateAccuracyPercentage } from "./utils/helpers";

// ─── Config ───────────────────────────────────────────────────
type Theme = "dark" | "light" | "neon" | "ocean" | "sunset";

const THEMES: { id: Theme; label: string }[] = [
  { id: "dark",   label: "dark"   },
  { id: "light",  label: "light"  },
  { id: "neon",   label: "neon"   },
  { id: "ocean",  label: "ocean"  },
  { id: "sunset", label: "sunset" },
];

const TIMER_OPTS: { value: TimerOption; label: string }[] = [
  { value: 30,  label: "30"  },
  { value: 60,  label: "60"  },
  { value: 300, label: "5m"  },
];

const MODE_OPTIONS: { value: TypingMode; icon: string; label: string }[] = [
  { value: "punctuation", icon: "@", label: "punctuation" },
  { value: "numbers",     icon: "#", label: "numbers"     },
  { value: "normal",      icon: "Aa", label: "words"      },
];

// ─── App ──────────────────────────────────────────────────────
export default function App() {
  const [theme,         setTheme]         = useState<Theme>("light");
  const [timerDuration, setTimerDuration] = useState<TimerOption>(30);
  const [mode,          setMode]          = useState<TypingMode>("normal");

  const {
    state, words, timeLeft, typed,
    errors, restart, totalTyped, wpm, accuracy,
  } = useEngine(timerDuration, mode);

  const accuracyPct = calculateAccuracyPercentage(errors, totalTyped);
  const isRunning   = state === "run";
  const isFinished  = state === "finish";

  // Sync theme to <html> so the ENTIRE page changes color
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleTimerChange = useCallback((val: TimerOption) => {
    if (!isRunning) setTimerDuration(val);
  }, [isRunning]);

  const handleModeChange = useCallback((val: TypingMode) => {
    if (!isRunning) setMode(val);
  }, [isRunning]);

  return (
    <div className="app-shell">

      {/* ══ HEADER ═══════════════════════════════════════════════ */}
      <header className="app-header">
        <span className="logo-icon">⌨</span>
        <span className="logo-text">speedtype</span>
      </header>

      {/* ══ TOOLBAR ══════════════════════════════════════════════ */}
      <nav
        className="toolbar"
        style={{
          opacity: isRunning ? 0 : 1,
          pointerEvents: isRunning ? "none" : "auto",
          transition: "opacity 0.25s ease",
        }}
      >
        {/* Mode group */}
        <div className="tb-group">
          {MODE_OPTIONS.map(({ value, icon, label }) => (
            <button
              key={value}
              className={`tb-btn${mode === value ? " tb-active" : ""}`}
              onClick={() => handleModeChange(value)}
            >
              <span className="tb-icon">{icon}</span>
              {label}
            </button>
          ))}
        </div>

        <span className="tb-divider" />

        {/* Timer group */}
        <div className="tb-group">
          {TIMER_OPTS.map(({ value, label }) => (
            <button
              key={value}
              className={`tb-btn${timerDuration === value ? " tb-active" : ""}`}
              onClick={() => handleTimerChange(value)}
            >
              {label}
            </button>
          ))}
        </div>

        <span className="tb-divider" />

        {/* Theme group */}
        <div className="tb-group">
          {THEMES.map(({ id, label }) => (
            <button
              key={id}
              className={`tb-btn${theme === id ? " tb-active" : ""}`}
              onClick={() => setTheme(id)}
            >
              <span className={`theme-dot td-${id}`} />
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ══ TYPING STAGE ═════════════════════════════════════════ */}
      <main className="stage">

        {/* Timer line (always visible) */}
        <div className="timer-line">
          <span
            className="timer-num"
            style={{
              color:
                isRunning && timeLeft <= 5
                  ? "var(--incorrect)"
                  : "var(--correct)",
              transition: "color 0.3s",
            }}
          >
            {timeLeft}
          </span>

          {isRunning && (
            <div className="live-row">
              <Chip label="wpm"  value={wpm}             />
              <Chip label="acc"  value={`${accuracy}%`} />
              <Chip label="err"  value={errors}   danger />
            </div>
          )}
        </div>

        {/* Words area — no card box, text sits directly on bg */}
        <div className="words-area">
          <UserTyping
            words={words}
            userInput={typed}
            status={state}
            className="words-text"
          />
        </div>

        {/* Restart row */}
        <div className="restart-line">
          <RestartButton onRestart={restart} />
          <span className="hint-text">tab + enter to restart</span>
        </div>

      </main>

      {/* ══ RESULTS (post-test) ═══════════════════════════════════ */}
      {isFinished && (
        <Results
          state={state}
          className="results-panel"
          errors={errors}
          accuracyPercentage={accuracyPct}
          wpm={Math.round(wpm)}
          total={totalTyped}
        />
      )}

    </div>
  );
}

// ─── Chip ─────────────────────────────────────────────────────
function Chip({
  label,
  value,
  danger,
}: {
  label: string;
  value: string | number;
  danger?: boolean;
}) {
  return (
    <div className="chip">
      <span
        className="chip-val"
        style={{ color: danger ? "var(--incorrect)" : "var(--correct)" }}
      >
        {value}
      </span>
      <span className="chip-label">{label}</span>
    </div>
  );
}
