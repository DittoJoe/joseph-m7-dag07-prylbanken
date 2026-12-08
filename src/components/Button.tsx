// Button: nu med onClick och pressed (för knappar som kan vara "nedtryckta", som en favoritknapp).
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  children: ReactNode;
  variant?: "primar" | "sekundar";
  disabled?: boolean;
  // En funktion som körs när man klickar. Den får inga argument och ger inget tillbaka.
  onClick?: () => void;
  // aria-pressed berättar för skärmläsare om en växlingsknapp är nedtryckt (true) eller inte (false).
  pressed?: boolean;
  // aria-label ger knappen ett namn om texten inte räcker (t.ex. bara en hjärt-emoji).
  etikett?: string;
};

export default function Button({ children, variant = "primar", disabled = false, onClick, pressed, etikett }: ButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.knapp} ${styles[variant]}`}
      disabled={disabled}
      onClick={onClick}
      aria-pressed={pressed}
      aria-label={etikett}
    >
      {children}
    </button>
  );
}
