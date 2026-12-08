import { ArrowRight } from "lucide-react";

export default function Location({
  scrollTo,
}: {
  scrollTo: (name: string) => void;
}) {
  return (
    <section id="visit" className="visit-section">
      <div className="visit-image image-frame">
        <img
          src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=88"
          alt="Friends enjoying coffee in a warm cafe"
        />
      </div>
      <div className="visit-copy">
        <p className="eyebrow">Your usual?</p>
        <h2>We hope so.</h2>
        <p>
          Come for a coffee. Stay for another. Our little table is a place for
          familiar faces and new ones.
        </p>
        <p className="small-rule">
          123 Main Street
          <br />
          Every day, 8am—4pm
        </p>
        <button className="outline-button" onClick={() => scrollTo("top")}>
          Find your way here <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}
