// Header visar nu hur många favoriter användaren har. Siffran kommer som prop uppifrån.
type HeaderProps = {
  antalFavoriter: number;
};

export default function Header({ antalFavoriter }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1>Prylbanken</h1>
        <p className="header__slogan">Låna prylar av dina grannar</p>
      </div>
      <nav aria-label="Huvudmeny">
        <a href="#start">Start</a>
        <a href="#prylar">Prylar</a>
        <a href="#om-oss">Om oss</a>
      </nav>
      {/* aria-live="polite": skärmläsare läser upp nya värdet när siffran ändras */}
      <p className="header__favoriter" aria-live="polite">
        Favoriter: {antalFavoriter}
      </p>
    </header>
  );
}
