import { ArrowUpRight } from "lucide-react";

export default function Hero({
  scrollTo,
}: {
  scrollTo: (name: string) => void;
}) {
  return (
    <section id="top" className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Independent coffee. Everyday joy.</p>
        <h1>
          Here’s to
          <br />
          <em>a better</em>
          <br />
          morning.
        </h1>
        <p className="hero-intro">
          Thoughtfully sourced. Curiously roasted. Really good coffee for the
          small, important ritual of starting again.
        </p>
        <button
          className="button button-dark mt-8"
          onClick={() => scrollTo("shop")}
        >
          Find your daily coffee <ArrowUpRight size={15} />
        </button>
        <p className="microcopy">Roasted in small batches in Bristol, UK.</p>
      </div>
      <div className="hero-image image-frame">
        <img
          src="/hero.png"
          alt="someone pouring coffee into a cup"
          className="w-full"
        />
      </div>
    </section>
  );
}
