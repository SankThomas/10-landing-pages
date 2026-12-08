import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute w-full">
      <div className="flex items-center justify-between bg-dark px-8 py-4">
        <a href="#top">
          <img src="/logo.svg" alt="Arc" className="size-14" />
        </a>

        <ul
          className={`
            absolute left-0 top-full flex w-full flex-col items-center justify-center
            gap-4 bg-light-green py-6 text-sm text-text
            transition-all duration-300 ease-in-out
            md:static md:w-auto md:flex-row md:bg-transparent md:py-0
            ${
              menuOpen
                ? "translate-y-0 opacity-100 visible"
                : "-translate-y-4 opacity-0 invisible"
            }
            md:translate-y-0 md:visible md:opacity-100
          `}
        >
          <li>
            <a href="#bike" className="hover:underline">
              The Bike
            </a>
          </li>
          <li>
            <a href="#technology" className="hover:underline">
              Technology
            </a>
          </li>
          <li>
            <a href="#ownership" className="hover:underline">
              Ownership
            </a>
          </li>
          <li>
            <a href="#ride" className="hover:underline">
              Find a ride
            </a>
          </li>
        </ul>

        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X className="size-8 text-text" />
          ) : (
            <Menu className="size-8 text-text" />
          )}
        </button>

        <button className="btn-green hidden lg:block">
          Book a test ride <ArrowUpRight className="inline" size={16} />
        </button>
      </div>
    </header>
  );
}
