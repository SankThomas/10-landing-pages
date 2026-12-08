import { ArrowUpRight, Menu, X } from "lucide-react";

interface HeaderProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  scrollTo: (name: string) => void;
}

export default function Header({
  menuOpen,
  setMenuOpen,
  scrollTo,
}: HeaderProps) {
  return (
    <header className="header container mx-auto">
      {menuOpen ? (
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      ) : (
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      )}

      <img
        src="/logo.svg"
        alt="Morrow"
        onClick={() => scrollTo("top")}
        className="size-24"
      />

      <nav className={`nav-links ${menuOpen ? "is-open" : ""}`}>
        <button
          className="mobile-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
        <button onClick={() => scrollTo("shop")}>Shop coffee</button>
        <button onClick={() => scrollTo("story")}>Subscriptions</button>
        <button onClick={() => scrollTo("journal")}>Our people</button>
        <button onClick={() => scrollTo("visit")}>Visit us</button>
      </nav>

      <button className="button button-dark">
        Shop the roast <ArrowUpRight className="inline size-4" />
      </button>
    </header>
  );
}
