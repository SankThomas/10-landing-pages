import { ArrowUpRight } from "lucide-react";

export default function CTA({
  scrollTo,
}: {
  scrollTo: (name: string) => void;
}) {
  return (
    <section className="closing-cta">
      <p className="eyebrow">Start a little ritual</p>
      <h2 className="lg:text-7xl xl:text-8xl my-6">
        Tomorrow looks better
        <br />
        with Morrow.
      </h2>
      <button className="button button-light" onClick={() => scrollTo("shop")}>
        Find your new cup <ArrowUpRight size={15} />
      </button>

      <p className="text-base mt-8">Fresh beans. A warm cup. A good place to begin.</p>
    </section>
  );
}
