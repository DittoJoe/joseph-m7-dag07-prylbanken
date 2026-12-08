import type { ReactNode } from "react";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";

type LayoutProps = {
  antalFavoriter: number; // Layout skickar bara vidare till Header
  children: ReactNode;
};

export default function Layout({ antalFavoriter, children }: LayoutProps) {
  return (
    <>
      <Header antalFavoriter={antalFavoriter} />
      <main id="start">{children}</main>
      <Footer />
    </>
  );
}
