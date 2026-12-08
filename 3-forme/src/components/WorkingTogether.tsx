import { ArrowUpRight } from "lucide-react";

export default function WorkingTogether() {
  return (
    <section className="material-section section-pad">
      <div className="grid gap-8 md:grid-cols-2 border-t pt-24 border-ink/30">
        <article>
          <span className="kicker">05 / Working together</span>
          <h2>For spaces with a point of view.</h2>
          <button className="outline-button">
            Start a conversation <ArrowUpRight size={16} />
          </button>
        </article>

        <article className="text-ink/70 lg:text-xl">
          <p>
            We work with architects, interior designers, and people creating
            considered places - from a single room to a complete hospitality
            project.
          </p>

          <div className="mt-8 grid gap-8 text-sm md:grid-cols-3">
            <p>
              01 / Material samples
              <br />A physical library of your project.
            </p>

            <p>
              02 / Bespoke dimensions
              <br />
              The right proportions for your space.
            </p>

            <p>
              03 / Project support
              <br />
              One conversation, start to finish
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
