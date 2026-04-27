import type { State } from "../hooks/useEngine";

/**
 * Inline caret — rendered as a <span> inside the text flow so it wraps
 * naturally with the paragraph.  No absolute positioning needed.
 */
export default function Caret({ status }: { status: State }) {
  const cls =
    status === "start"
      ? "caret caret--idle"
      : status === "run"
      ? "caret caret--typing"
      : "caret caret--done";

  return <span aria-hidden="true" className={cls} />;
}
