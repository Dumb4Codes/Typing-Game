import { useRef } from "react";
import { MdRefresh } from "react-icons/md";

export default function RestartButton({
  onRestart: handleRestart,
  className = "",
}: {
  onRestart: () => void;
  className?: string;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    buttonRef.current?.blur();
    handleRestart();
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={`restart-btn ${className}`}
      title="Restart (Tab + Enter)"
    >
      <MdRefresh style={{ width: "1.25rem", height: "1.25rem" }} />
    </button>
  );
}
