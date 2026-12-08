// Steg 1 · En liten komponent med EN prop. CSS Modules ger varje klass ett unikt namn,
// så att "ledig" här aldrig krockar med "ledig" i en annan fil.
import styles from "./StatusBadge.module.css";

// Typen beskriver vilka props komponenten får. ledig måste vara true eller false.
type StatusBadgeProps = {
  ledig: boolean;
};

export default function StatusBadge({ ledig }: StatusBadgeProps) {
  // Ternary: välj mellan två texter. Klassen styr färgen (grön eller röd).
  return (
    <span className={`${styles.badge} ${ledig ? styles.ledig : styles.utlanad}`}>
      {ledig ? "Ledig" : "Utlånad"}
    </span>
  );
}
