import { ArrowUpRight, Menu } from "lucide-react";

export default function Header({ onReserve }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 text-white">
      <div className="mx-auto flex max-w-360 items-center justify-between px-5 py-5 md:px-12 md:py-7">
        <a href="#top">
          <img src="/logo.svg" alt="solace" />
        </a>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          <a
            className="transition-opacity hover:opacity-60 text-sm tracking-wide"
            href="#stay"
          >
            The house
          </a>
          <a
            className="transition-opacity hover:opacity-60 text-sm tracking-wide"
            href="#rooms"
          >
            The rooms
          </a>
          <a
            className="transition-opacity hover:opacity-60 text-sm tracking-wide"
            href="#journal"
          >
            Journal
          </a>
        </nav>
        <button
          onClick={onReserve}
          className="hidden border border-white/60 px-4 py-2 uppercase transition-colors hover:bg-white hover:text-ink md:block text-sm button-light"
        >
          Reserve your stay <ArrowUpRight className="ml-2 inline size-3" />
        </button>
        <details className="relative md:hidden">
          <summary className="list-none">
            <Menu className="size-5" />
          </summary>
          <div className="absolute right-0 top-10 w-56 border-t border-white/20 bg-moss px-5 py-5">
            <div className="flex flex-col gap-5 text-sm uppercase">
              <a href="#stay">The house</a>
              <a href="#rooms">The rooms</a>
              <a href="#journal">Journal</a>
              <button className="button-light mt-2 w-full" onClick={onReserve}>
                Reserve your stay
              </button>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
