import { useCallback, useEffect, useRef, useState } from "react";

// Extend allowed codes to include punctuation for punctuation mode
const PUNCTUATION_CODES = new Set([
  "Period",      // .
  "Comma",       // ,
  "Semicolon",   // ;
  "Quote",       // '
  "Slash",       // /
  "Backslash",   // \
  "Minus",       // -
  "Equal",       // =
  "BracketLeft", // [
  "BracketRight",// ]
  "Backquote",   // `
  "IntlBackslash",
]);

const isKeyboardCodeAllowed = (code: string): boolean => {
  return (
    code.startsWith("Key") ||
    code.startsWith("Digit") ||
    code === "Backspace" ||
    code === "Space" ||
    PUNCTUATION_CODES.has(code)
  );
};

export default function useTypings(enabled: boolean) {
  const [cursor, setCursor] = useState(0);
  const [typed, setTyped] = useState<string>("");
  const totalTyped = useRef(0);

  const keydownHandler = useCallback(
    (e: KeyboardEvent) => {
      const { key, code } = e;

      if (!enabled || !isKeyboardCodeAllowed(code)) {
        return;
      }

      // Prevent spacebar from scrolling the page
      if (code === "Space") {
        e.preventDefault();
      }

      switch (key) {
        case "Backspace":
          setTyped((prev) => prev.slice(0, -1));
          setCursor((prev) => Math.max(0, prev - 1));
          totalTyped.current = Math.max(0, totalTyped.current - 1);
          break;

        default:
          setTyped((prev) => prev.concat(key));
          setCursor((prev) => prev + 1);
          totalTyped.current += 1;
      }
    },
    [enabled]
  );

  const clearTyped = useCallback(() => {
    setTyped("");
    setCursor(0);
  }, []);

  const resetTotalTyped = useCallback(() => {
    totalTyped.current = 0;
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", keydownHandler);
    return () => window.removeEventListener("keydown", keydownHandler);
  }, [keydownHandler]);

  return {
    typed,
    cursor,
    clearTyped,
    resetTotalTyped,
    totalTyped: totalTyped.current,
  };
}
