import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-green py-20">
      <div className="max-width px-8 grid gap-8 lg:grid-cols-[1.1fr_0.4fr] lg:items-center">
        <article>
          <h2 className="text-dark lg:text-9xl">
            Don't just look. <br /> Feel it.
          </h2>
        </article>

        <article className="space-y-6">
          <p className="text-dark text-lg lg:text-xl">Thirty minutes. Your city. A very different way through it.</p>
          <p className="text-dark">
            Test rides in Copenhagen, Amsterdam, and Berlin. No pressure. Just a
            good ride.
          </p>
          <button className="btn-green bg-dark text-text">
            Book a free test ride <ArrowUpRight className="inline size-4" />
          </button>
        </article>
      </div>
    </section>
  );
}
