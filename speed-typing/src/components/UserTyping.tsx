import { memo } from "react";
import Caret from "./Caret";
import type { State } from "../hooks/useEngine";

// ─── Character state ───────────────────────────────────────────
type CharState = "correct" | "incorrect" | "incorrect-space" | "active" | "untyped";

function getCharState(
  expected: string,
  userInput: string,
  index: number,
  cursor: number
): CharState {
  // Char at cursor = "active" (highlights the next key to press)
  if (index === cursor) return "active";
  // Past the cursor = not typed yet
  if (index > cursor) return "untyped";
  // Before cursor = compare typed vs expected
  const actual = userInput[index];
  if (actual === expected) return "correct";
  if (expected === " ") return "incorrect-space";
  return "incorrect";
}

// ─── Single character span ─────────────────────────────────────
const Character = memo(function Character({
  char,
  state,
}: {
  char: string;
  state: CharState;
}) {
  const cls =
    state === "correct"
      ? "ch-correct"
      : state === "incorrect"
      ? "ch-incorrect"
      : state === "incorrect-space"
      ? "ch-incorrect-space"
      : state === "active"
      ? "ch-active"
      : "ch-untyped";

  return <span className={cls}>{char}</span>;
});

// ─── Token: word-group or space ────────────────────────────────
interface Token {
  chars: string[];   // characters in this token
  startIdx: number;  // absolute index of first char in words string
  isSpace: boolean;  // true for the space between words
}

/**
 * Split the words string into word-tokens and space-tokens.
 * Each word-token will be wrapped in an inline-block span so the browser
 * NEVER breaks a word across lines (fixes the "pla / stic" bug).
 */
function tokenize(words: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < words.length) {
    if (words[i] === " ") {
      tokens.push({ chars: [" "], startIdx: i, isSpace: true });
      i++;
    } else {
      const start = i;
      while (i < words.length && words[i] !== " ") i++;
      tokens.push({
        chars: words.slice(start, i).split(""),
        startIdx: start,
        isSpace: false,
      });
    }
  }

  return tokens;
}

// ─── Main component ────────────────────────────────────────────
/**
 * Renders the FULL `words` string grouped by word-tokens.
 * Each word is wrapped in `display: inline-block` so it never breaks
 * in the middle when the container wraps lines.
 * The Caret is injected inline at the cursor position.
 */
export default function UserTyping({
  userInput,
  words,
  status,
  className,
}: {
  userInput: string;
  words: string;
  status: State;
  className?: string;
}) {
  const cursor = userInput.length;
  const tokens = tokenize(words);
  const totalLen = words.length;

  return (
    <div className={className}>
      {tokens.map((token) => {
        // A space token: render as a plain inline span (spaces CAN wrap)
        if (token.isSpace) {
          const idx = token.startIdx;
          return (
            <span key={idx}>
              {idx === cursor && <Caret status={status} />}
              <Character
                char=" "
                state={getCharState(" ", userInput, idx, cursor)}
              />
            </span>
          );
        }

        // A word token: wrap in inline-block so the whole word stays together
        return (
          <span
            key={token.startIdx}
            style={{ display: "inline-block", whiteSpace: "nowrap" }}
          >
            {token.chars.map((char, j) => {
              const absIdx = token.startIdx + j;
              return (
                <span key={absIdx}>
                  {absIdx === cursor && <Caret status={status} />}
                  <Character
                    char={char}
                    state={getCharState(char, userInput, absIdx, cursor)}
                  />
                </span>
              );
            })}
          </span>
        );
      })}

      {/* Caret after the very last character */}
      {cursor >= totalLen && <Caret status={status} />}
    </div>
  );
}
