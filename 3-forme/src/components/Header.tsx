import { ArrowUpRight, Menu, X } from "lucide-react";

interface HeaderProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export default function Header({ menuOpen, setMenuOpen }: HeaderProps) {
  return (
    <header className="header">
      <a className="logo" href="#top" aria-label="Forme home">
        <img src="/logo.png" alt="Forme" />
      </a>
      <nav className={`desktop-nav ${menuOpen ? "mobile-nav-open" : ""}`}>
        <a href="#objects" onClick={() => setMenuOpen(false)}>
          Furniture
        </a>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          Objects
        </a>
        <a href="#journal" onClick={() => setMenuOpen(false)}>
          Studio
        </a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Journal
        </a>
      </nav>

      <button className="bg-rust p-4 font-semibold text-white transition hover:opacity-75 hidden lg:block">
        Visit the showroom <ArrowUpRight className="inline size-4" />
      </button>
      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
    </header>
  );
}
