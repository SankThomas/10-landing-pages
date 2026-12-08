import { ArrowUpRight } from "lucide-react";

export default function Location({
  scrollTo,
}: {
  scrollTo: (name: string) => void;
}) {
  return (
    <section id="visit" className="visit-section py-12">
      <div className="visit-image image-frame">
        <img
          src="/usual.png"
          alt="Friends enjoying coffee in a warm cafe"
        />
      </div>
      <div className="visit-copy">
        <p className="eyebrow">A seat at our table</p>
        <h2 className="lg:text-7xl">Your usual? <br />We hope so.</h2>
        <p>
          Come for a coffee. Stay for another. Our little café is a place for familiar faces and new ones.
        </p>
        <p className="small-rule">
          14 Orchard Street, Bristol <br />
          Mon–Fri 07:30–16:00 <br />
          Sat–Sun 09:00–16:00
        </p>
        <button className="outline-button" onClick={() => scrollTo("top")}>
          Find your way here <ArrowUpRight size={14} />
        </button>
      </div>
    </section>
  );
}
