import { useCallback, useEffect, useRef, useState } from "react";
import useCountdownTimer from "./useCountdownTimer";
import useWords from "./useWords";
import type { TypingMode } from "./useWords";
import useTypings from "./useTypings";
import { countErrors } from "../utils/helpers";

export type State = "start" | "run" | "finish";
export type TimerOption = 30 | 60 | 300;

const NUMBER_OF_WORDS = 20;

export default function useEngine(
  timerDuration: TimerOption = 30,
  mode: TypingMode = "normal"
) {
  const [state, setState] = useState<State>("start");
  const { words, updateWords } = useWords(NUMBER_OF_WORDS, mode);
  const { timeLeft, startCountdown, resetCountdown } =
    useCountdownTimer(timerDuration);
  const { typed, cursor, clearTyped, resetTotalTyped, totalTyped } = useTypings(
    state !== "finish"
  );

  const [errors, setErrors] = useState(0);

  // Track when typing started for accurate live WPM
  const startTimeRef = useRef<number | null>(null);

  const isStarting = state === "start" && cursor > 0;
  const areWordsFinished = cursor === words.length;

  const sumErrors = useCallback(() => {
    const wordsReached = words.substring(0, cursor);
    setErrors((prev) => prev + countErrors(typed, wordsReached));
  }, [typed, words, cursor]);

  // Typing just started → transition to run
  useEffect(() => {
    if (isStarting) {
      setState("run");
      startCountdown();
      startTimeRef.current = Date.now();
    }
  }, [isStarting, startCountdown]);

  // Time's up → finish
  useEffect(() => {
    if (!timeLeft) {
      setState("finish");
      sumErrors();
    }
  }, [timeLeft, sumErrors]);

  // All words typed → load next batch without stopping
  useEffect(() => {
    if (areWordsFinished) {
      sumErrors();
      updateWords();
      clearTyped();
    }
  }, [areWordsFinished, sumErrors, updateWords, clearTyped]);

  // ─── restart ──────────────────────────────────────────────────
  const restart = useCallback(() => {
    resetCountdown();
    resetTotalTyped();
    setState("start");
    setErrors(0);
    startTimeRef.current = null;
    updateWords();
    clearTyped();
  }, [clearTyped, updateWords, resetCountdown, resetTotalTyped]);

  // Restart when timer duration or mode changes (don't include restart in deps
  // to avoid infinite loop – changes to timerDuration/mode are the triggers)
  useEffect(() => {
    restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerDuration, mode]);

  // ─── Tab + Enter shortcut to restart ─────────────────────────
  useEffect(() => {
    let tabDown = false;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        e.preventDefault();
        tabDown = true;
        return;
      }
      if (e.key === "Enter" && tabDown) {
        e.preventDefault();
        restart();
        tabDown = false;
        return;
      }
      tabDown = false;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "Tab") tabDown = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [restart]);

  // ─── Live WPM (correct chars / 5 / elapsed minutes) ──────────
  const elapsedSeconds =
    startTimeRef.current != null
      ? (Date.now() - startTimeRef.current) / 1000
      : 0;
  const elapsedMinutes = elapsedSeconds / 60;

  // Raw WPM: total keystrokes / 5 / minutes (all typed, including errors)
  const wpm =
    elapsedMinutes > 0 ? Math.round(totalTyped / 5 / elapsedMinutes) : 0;

  // ─── Live Accuracy ───────────────────────────────────────────
  const accuracy =
    totalTyped > 0
      ? Math.round(((totalTyped - errors) / totalTyped) * 100)
      : 100;

  return {
    state,
    words,
    timeLeft,
    typed,
    errors,
    totalTyped,
    restart,
    wpm,
    accuracy,
  };
}
