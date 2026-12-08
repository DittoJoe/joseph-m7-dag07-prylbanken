// Steg 3 · Komposition: Card vet inget om vad som ligger inuti, den bara ramar in det.
import type { ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = {
  rubrik?: string; // valfri rubrik
  children: ReactNode;
};

export default function Card({ rubrik, children }: CardProps) {
  return (
    <section className={styles.card}>
      {/* && : visa rubriken bara om den finns (texten är aldrig 0, så det är säkert här) */}
      {rubrik && <h2>{rubrik}</h2>}
      {children}
    </section>
  );
}
