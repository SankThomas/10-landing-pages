import { ArrowRight } from "lucide-react";

export default function CTA({
  scrollTo,
}: {
  scrollTo: (name: string) => void;
}) {
  return (
    <section className="closing-cta">
      <p className="eyebrow">Start a good thing</p>
      <h2>
        Tomorrow looks better
        <br />
        <em>with Morrow.</em>
      </h2>
      <button className="button button-light" onClick={() => scrollTo("shop")}>
        Find your new cup <ArrowRight size={15} />
      </button>
    </section>
  );
}
