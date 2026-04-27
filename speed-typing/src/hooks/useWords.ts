import { useCallback, useState } from "react";

export type TypingMode = "normal" | "numbers" | "punctuation";

// ─── Common everyday word pool ────────────────────────────────
// Short to medium, high-frequency English words only.
const WORDS: string[] = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
  "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
  "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
  "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know",
  "take", "people", "into", "year", "your", "good", "some", "could",
  "them", "see", "other", "than", "then", "now", "look", "only", "come",
  "its", "over", "think", "also", "back", "after", "use", "two", "how",
  "our", "work", "first", "well", "way", "even", "new", "want", "any",
  "these", "give", "day", "most", "us", "between", "need", "large",
  "often", "hand", "high", "place", "hold", "turn", "help", "start",
  "never", "next", "last", "long", "little", "own", "right", "move",
  "try", "kind", "tell", "much", "keep", "play", "show", "every", "add",
  "name", "off", "always", "those", "both", "learn", "point", "city",
  "end", "open", "still", "might", "near", "real", "life", "few", "ran",
  "home", "read", "body", "music", "color", "stand", "sun", "run",
  "book", "food", "word", "sleep", "door", "fire", "walk", "rain",
  "talk", "face", "land", "side", "more", "feel", "road", "air", "stop",
  "fast", "wind", "hand", "grow", "warm", "free", "full", "dark",
  "cold", "small", "true", "fact", "room", "form", "plan", "case",
  "mind", "kind", "hard", "game", "tree", "hair", "eyes", "best",
  "sure", "late", "able", "deal", "line", "once", "once", "near",
  "find", "sign", "each", "note", "call", "same", "part", "been",
];

const PUNCTUATION_MARKS = [".", ",", "!", "?", ";", ":"];

// ─── Pick `count` random words from the pool ──────────────────
function pickWords(count: number): string[] {
  const picked: string[] = [];
  for (let i = 0; i < count; i++) {
    picked.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
  }
  return picked;
}

// ─── Generate a words string based on mode ────────────────────
function generateWords(count: number, mode: TypingMode): string {
  const wordList = pickWords(count);

  if (mode === "numbers") {
    // Sprinkle integers: every ~5th word is replaced by a number
    return wordList
      .map((word, i) => {
        if (i % 5 === 4) return String(Math.floor(Math.random() * 999) + 1);
        if (i % 7 === 3) {
          // Insert "word number" pairs like "age 25"
          const n = Math.floor(Math.random() * 90) + 10;
          return `${word} ${n}`;
        }
        return word;
      })
      .join(" ");
  }

  if (mode === "punctuation") {
    return wordList
      .map((word, i) => {
        if (i % 3 === 2) {
          const p = PUNCTUATION_MARKS[Math.floor(Math.random() * PUNCTUATION_MARKS.length)];
          return word + p;
        }
        if (i % 9 === 6) return `"${word}"`;
        return word;
      })
      .join(" ");
  }

  return wordList.join(" ");
}

// ─── Hook ─────────────────────────────────────────────────────
export default function useWords(count: number, mode: TypingMode = "normal") {
  const [words, setWords] = useState<string>(() => generateWords(count, mode));

  const updateWords = useCallback(() => {
    setWords(generateWords(count, mode));
  }, [count, mode]);

  return { words, updateWords };
}
