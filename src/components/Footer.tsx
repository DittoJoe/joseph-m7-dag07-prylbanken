// Steg 3 · Klamrar { } i JSX: här kör vi JavaScript mitt i texten.
export default function Footer() {
  // En vanlig JavaScript-rad ovanför return. Den körs varje gång komponenten ritas.
  const ar = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* { } betyder: kör det här som JavaScript och skriv ut resultatet */}
      <p>© {ar} Prylbanken</p>
    </footer>
  );
}
