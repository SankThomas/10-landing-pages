import { useState, type SyntheticEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Menu,
  Mountain,
  X,
} from "lucide-react";
import { gear, photos, routes } from "./data";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <div className="min-h-screen overflow-hidden">
      <header className="absolute left-0 top-0 z-20 w-full px-5 py-5 text-white sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide"
          >
            <Mountain className="size-4" /> Atlas / Field Co.
          </a>
          <nav className="hidden items-center gap-7 text-[0.6rem] font-bold uppercase tracking-[0.15em] text-white/75 md:flex">
            <a className="transition hover:text-white" href="#routes">
              Explore
            </a>
            <a className="transition hover:text-white" href="#journal">
              Journal
            </a>
            <a className="transition hover:text-white" href="#gear">
              Field gear
            </a>
            <a className="transition hover:text-white" href="#about">
              Our approach
            </a>
          </nav>
          <button
            className="hidden border border-white/50 px-3 py-2 text-[0.6rem] font-bold uppercase tracking-[0.12em] transition hover:bg-white hover:text-ink md:block"
            onClick={() =>
              document.getElementById("newsletter")?.scrollIntoView()
            }
          >
            Stay outside <ArrowRight className="ml-1 inline size-3" />
          </button>
          <button
            aria-label="Open navigation"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="absolute left-0 top-full w-full bg-ink px-6 py-5 shadow-xl md:hidden">
            {["routes", "journal", "gear", "about"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-white/10 py-3 font-display text-xl uppercase"
              >
                {item === "routes"
                  ? "Explore"
                  : item === "gear"
                    ? "Field gear"
                    : item === "about"
                      ? "Our approach"
                      : "Journal"}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section
          className="relative flex min-h-162 items-end bg-[#3d4d4c] bg-cover bg-center px-5 pb-14 pt-32 sm:min-h-180 sm:px-10 lg:px-16"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(10, 26, 27, .78), rgba(10, 26, 27, .12)), url(${photos.hero})`,
          }}
        >
          <div className="absolute inset-0 bg-linear-to-t from-[#102422]/70 via-transparent to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl">
            <div className="max-w-lg reveal">
              <p className="mb-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-white/65">
                A field guide to going further
              </p>
              <h1 className="display-title text-white">
                Go further.
                <br />
                Come back
                <br />
                different.
              </h1>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/75">
                Everything you need to get out there, stay out there, and return
                with a better story.
              </p>
              <a href="#routes" className="solid-button mt-7">
                Find your route <ArrowDownRight className="size-3" />
              </a>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
            <div>
              <p className="eyebrow mb-5">01 / The best route</p>
              <h2 className="section-title max-w-md">
                Isn't always the one that takes you the longest.
              </h2>
            </div>
            <div className="lg:pt-9">
              <p className="body-copy max-w-md">
                We build journeys for people who want to feel a place, not just
                pass through it. Get in, get good company, get wild, and see
                where the path takes you.
              </p>
              <div className="mt-8 grid grid-cols-3 border-t border-ink/20 pt-4">
                <div>
                  <strong className="font-display text-2xl">6–10</strong>
                  <span className="block text-[0.6rem] uppercase tracking-wider text-ink/50">
                    days in the field
                  </span>
                </div>
                <div>
                  <strong className="font-display text-2xl">Local</strong>
                  <span className="block text-[0.6rem] uppercase tracking-wider text-ink/50">
                    knowledge first
                  </span>
                </div>
                <div>
                  <strong className="font-display text-2xl">2027</strong>
                  <span className="block text-[0.6rem] uppercase tracking-wider text-ink/50">
                    next departure
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="routes"
          className="bg-mist px-5 py-16 sm:px-10 lg:px-16 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="eyebrow mb-4">02 / In the wild</p>
                <h2 className="section-title">Out there starts here.</h2>
              </div>
              <a
                href="#newsletter"
                className="hidden text-[0.65rem] font-bold uppercase tracking-[0.12em] underline underline-offset-4 sm:block"
              >
                See all routes <ArrowRight className="ml-1 inline size-3" />
              </a>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {routes.map((route, index) => (
                <article key={route.name} className="group">
                  <div className="aspect-[1.15] overflow-hidden bg-sage">
                    <img
                      src={route.image}
                      alt={route.name}
                      className="size-full object-cover grayscale-15 transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <p className="eyebrow mt-4">0{index + 1} / Route</p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase">
                    {route.name}
                  </h3>
                  <p className="body-copy mt-1 max-w-xs">
                    {route.detail}. A better reason to leave the house.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="journal"
          className="bg-moss px-5 py-16 text-paper sm:px-10 lg:px-16 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow mb-5">03 / The field notes</p>
              <h2 className="section-title">
                Seven days.
                <br />A different
                <br />
                perspective.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/65">
                A field journal from the edges of the ordinary. Carry less,
                notice more. Leave the map a little better than you found it.
              </p>
              <a href="#about" className="solid-button mt-7">
                Read the journal <ArrowRight className="size-3" />
              </a>
            </div>
            <div className="space-y-1">
              {[
                "Meet the mountains",
                "Into the high country",
                "The quieter passes",
                "A long way from ordinary",
              ].map((item, i) => (
                <a
                  href="#about"
                  key={item}
                  className="group flex items-center gap-5 border-b border-paper/15 py-4"
                >
                  <span className="font-display text-sm text-rust">
                    0{i + 1}
                  </span>
                  <span className="font-display text-xl font-bold uppercase">
                    {item}
                  </span>
                  <span className="ml-auto text-paper/30 transition group-hover:translate-x-1 group-hover:text-rust">
                    <ArrowRight className="size-4" />
                  </span>
                </a>
              ))}
              <div className="mt-8 h-20 opacity-70">
                <svg
                  viewBox="0 0 500 100"
                  className="h-full w-full"
                  preserveAspectRatio="none"
                >
                  <polyline
                    points="0,80 30,55 55,70 85,25 120,58 145,40 175,61 205,31 240,52 265,20 300,48 330,34 360,70 395,40 430,80 465,55 500,64"
                    fill="none"
                    stroke="#f26535"
                    strokeWidth="3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section id="gear" className="px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <p className="eyebrow mb-4">04 / Built for out there</p>
              <h2 className="section-title">
                The right gear
                <br />
                makes a difference.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {gear.map((item) => (
                <article key={item.name} className="group">
                  <div
                    className={`flex aspect-square items-center justify-center overflow-hidden ${item.color}`}
                  >
                    <span className="font-display text-[9rem] font-bold text-black/20 transition duration-500 group-hover:scale-110">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase">
                    {item.name}
                  </h3>
                  <p className="body-copy mt-1">
                    {item.detail} Made with less, for more miles.
                  </p>
                  <button className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.12em] underline underline-offset-4">
                    Shop the collection{" "}
                    <ArrowRight className="ml-1 inline size-3" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="bg-sage px-5 py-16 sm:px-10 lg:px-16 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-3">
            <div>
              <p className="eyebrow mb-4">05 / A good trip starts</p>
              <h2 className="section-title">Before the trailhead.</h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-2">
              <div>
                <h3 className="font-display text-xl font-bold uppercase">
                  Pack with purpose
                </h3>
                <p className="body-copy mt-3">
                  A smaller footprint with the right tools makes all the
                  difference.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold uppercase">
                  Build your trail legs
                </h3>
                <p className="body-copy mt-3">
                  A little preparation goes a long way when the sky changes.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold uppercase">
                  Leave room for wonder
                </h3>
                <p className="body-copy mt-3">
                  The best plans leave space for something unexpected.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="min-h-97 bg-[#253f42] bg-cover bg-center px-5 py-16 sm:px-10 lg:px-16"
          style={{
            backgroundImage: `linear-gradient(rgba(17, 39, 40, .25), rgba(17, 39, 40, .45)), url(${photos.night})`,
          }}
        >
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-8 pt-28">
            <h2 className="section-title max-w-md text-white">
              The places we go
              <br />
              aren't ours to keep.
            </h2>
            <p className="hidden max-w-xs text-sm leading-relaxed text-white/75 md:block">
              We want wild places and wild ideas to be here for a long time.
              That means every person on foot has a responsibility to tread more
              thoughtfully.
            </p>
          </div>
        </section>

        <section
          id="newsletter"
          className="bg-rust px-5 py-14 sm:px-10 lg:px-16"
        >
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white/65">
                06 / The next step
              </p>
              <h2 className="display-title mt-4 text-white">Is yours.</h2>
            </div>
            <div>
              {subscribed ? (
                <div className="flex items-center gap-3 text-white">
                  <Check className="size-5" />
                  <p className="font-display text-xl font-bold uppercase">
                    You're on the list.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex max-w-md border-b border-white/50 pb-2"
                >
                  <input
                    required
                    type="email"
                    placeholder="Your email address"
                    aria-label="Your email address"
                    className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/70"
                  />
                  <button className="font-display text-sm font-bold uppercase text-white">
                    Join us <ArrowRight className="ml-1 inline size-4" />
                  </button>
                </form>
              )}
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                No noise, just a few good things from outside. One note a month.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-paper px-5 py-9 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 border-b border-ink/15 pb-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a
              href="#top"
              className="flex items-center gap-2 font-display text-sm font-bold uppercase"
            >
              <Mountain className="size-4" /> Atlas / Field Co.
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/55">
              For those who find the best things are a little further out.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-ink/65">
            <a href="#routes">Routes</a>
            <a href="#journal">Journal</a>
            <a href="#gear">Gear</a>
            <a href="#about">About</a>
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-7xl text-[0.6rem] uppercase tracking-wider text-ink/45">
          &copy; {new Date().getFullYear()} Atlas / Field Co. — Take the long
          way.
        </p>
      </footer>
    </div>
  );
}
