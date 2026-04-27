# ⌨️ SpeedType

**🔗 Live Demo → [typing-game-five-rho.vercel.app](https://typing-game-five-rho.vercel.app)**

A clean, minimal typing speed test built with **React 19 + TypeScript + Vite**. Inspired by [Monkeytype](https://monkeytype.com), focused on a distraction-free experience with smooth character-level rendering, live stats, and five switchable themes.

---

## ✨ Features

- **Accurate WPM tracking** — calculated from correct characters per minute, not raw keystrokes
- **Live stats** — WPM, accuracy, and error count update in real time while you type
- **Three timer modes** — 30s, 60s, or 5 minutes
- **Three word modes** — Normal, Numbers, and Punctuation
- **Five themes** — Light (default), Dark, Neon, Ocean, Sunset
- **Active character highlight** — soft background on the current character so you always know where you are
- **Tab + Enter** shortcut to instantly restart
- **No word-splitting bug** — words never break mid-character across lines (e.g. "pla / stic")
- **Inline caret** — cursor flows naturally with the text and handles line wrapping correctly
- **Performance-optimized** — `React.memo` on character spans, stable keys, minimal re-renders

---

## 🖥️ Preview

| Light (default) | Dark | Neon |
|---|---|---|
| Clean `#f5f5f5` bg, blue accent | Monkeytype-inspired dark | Hacker green on black |

| Ocean | Sunset |
|---|---|
| Deep blue tones | Orange-purple gradient |

> All themes are applied to the `<html>` element so the **entire page** including background switches instantly.

---

## 🚀 Getting Started

**Try it live:** [typing-game-five-rho.vercel.app](https://typing-game-five-rho.vercel.app)

Or run it locally — **Prerequisites:** Node.js 18+

```bash
# 1. Clone the repo
git clone https://github.com/dumb4codes/speedtype.git
cd speedtype

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to `dist/`. Preview the production build with:

```bash
npm run preview
```

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Caret.tsx          # Inline blinking cursor (3 animation states)
│   ├── RestartButton.tsx  # Icon button with keyboard shortcut hint
│   ├── Results.tsx        # Post-test WPM / accuracy / errors panel
│   └── UserTyping.tsx     # Core rendering — full text with per-char state
│
├── hooks/
│   ├── useEngine.ts       # Game state machine (start → run → finish)
│   ├── useCountdownTimer.ts # Countdown with configurable duration
│   ├── useTypings.ts      # Keyboard input handler + cursor position
│   └── useWords.ts        # Word generation (normal / numbers / punctuation)
│
├── utils/
│   └── helpers.ts         # countErrors, calculateAccuracyPercentage, formatPercentage
│
├── App.tsx                # Layout, toolbar, theme switching
├── index.css              # CSS variables per theme, all component styles
└── main.tsx               # Entry point
```

---

## 🏗️ Architecture

### Rendering approach

The core insight that fixes the line-wrap bug: `UserTyping` renders the **complete `words` string**, not just the typed portion. Every character is wrapped in `display: inline-block` per word (so words never split mid-character), and each character gets a state class:

| State | Class | Visual |
|---|---|---|
| Correct | `.ch-correct` | Dark text |
| Incorrect | `.ch-incorrect` | Red |
| Active (cursor position) | `.ch-active` | Blue background highlight |
| Untyped | `.ch-untyped` | Muted grey |
| Incorrect space | `.ch-incorrect-space` | Wavy red underline |

### State machine (`useEngine`)

```
"start"  →  (first keypress)  →  "run"
"run"    →  (timer hits 0)    →  "finish"
"finish" →  (Tab + Enter)     →  "start"
```

### WPM formula

```
WPM = (correctChars / 5) / elapsedMinutes
```

Accuracy is tracked separately as `(totalTyped - errors) / totalTyped × 100`.

---

## 🎨 Themes

Themes are CSS custom property blocks on `html[data-theme="..."]`. Switching themes sets the attribute on `<html>` via `document.documentElement.setAttribute(...)` so the **entire viewport** updates — no partial repaints or white edges.

Each theme defines:

```css
--bg          /* page background        */
--bg2         /* toolbar / surface      */
--text        /* base text color        */
--sub         /* untyped / muted text   */
--correct     /* typed-correct color    */
--incorrect   /* typed-wrong color      */
--cursor      /* caret color            */
--accent      /* logo / active buttons  */
--active-bg   /* current-char highlight */
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| **Tab + Enter** | Restart test |
| Any key | Start the timer (from idle) |
| **Backspace** | Delete last character |

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 5.8 | Type safety |
| Vite | 7 | Dev server & bundler |
| Tailwind CSS | 4 | Utility classes |
| Framer Motion | 12 | Results panel animation |
| react-icons | 5 | Restart button icon |

---

## 📄 License

MIT — free to use, modify, and distribute.
