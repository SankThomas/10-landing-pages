import { ArrowUpRight } from "lucide-react";

export default function Journal() {
  return (
    <section id="journal" className="journal-section section-pad">
      <span className="kicker">The journal</span>
      <h2>Notes on living with less.</h2>
      <div className="journal-grid">
        {[
          "The beauty of an open grain",
          "A chair, eighteen iterations",
          "A home that leaves room",
        ].map((title, index) => (
          <article key={title}>
            <span className="kicker">0{index + 1} min read</span>
            <h3>{title}</h3>
            <p>
              {
                [
                  "Why we leave oak honest - and what happens when you let it age.",
                  "From the first paper sketch to the subtle curve that made it work.",
                  "Inside a compact apartment where every object has a reason to be.",
                ][index]
              }
            </p>
            <a href="#contact">
              Read story <ArrowUpRight size={14} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
