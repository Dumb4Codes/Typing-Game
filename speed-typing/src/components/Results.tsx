import { motion } from "framer-motion";
import { formatPercentage } from "../utils/helpers";
import type { State } from "../hooks/useEngine";

export default function Results({
  state,
  errors,
  accuracyPercentage,
  wpm,
  total,
  className,
}: {
  state: State;
  errors: number;
  accuracyPercentage: number;
  total: number;
  wpm: number;
  className?: string;
}) {
  if (state !== "finish") return null;

  const stats = [
    { label: "wpm",      value: wpm,                             color: "var(--accent)"    },
    { label: "accuracy", value: formatPercentage(accuracyPercentage), color: "var(--text)" },
    { label: "errors",   value: errors,                          color: "var(--incorrect)" },
    { label: "raw",      value: `${total} chars`,                color: "var(--sub)"       },
  ];

  return (
    <motion.div
      className={className ?? ""}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "1.5rem" }}
    >
      <span style={{ fontSize: "0.65rem", letterSpacing: "0.15em", color: "var(--sub)", textTransform: "uppercase" }}>
        results
      </span>

      <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
        {stats.map(({ label, value, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
            style={{ display: "flex", flexDirection: "column" }}
          >
            <span style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--sub)", marginBottom: "4px" }}>
              {label}
            </span>
            <span style={{ fontSize: "2.8rem", fontWeight: 700, color, lineHeight: 1 }}>
              {value}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
