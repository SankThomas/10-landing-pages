import { ArrowUpRight } from "lucide-react";

export default function Contact({
  setNewsletterOpen,
}: {
  setNewsletterOpen: (open: boolean) => void;
}) {
  return (
    <section id="contact" className="closing-section">
      <div>
        <span className="kicker text-white">Come a little closer</span>
        <h2>
          Objects are better
          <br />
          in person.
        </h2>
        <button
          className="light-button text-ink bg-white"
          onClick={() => setNewsletterOpen(true)}
        >
          Plan your visit <ArrowUpRight size={15} />
        </button>
      </div>
      <div className="closing-details">
        <p className="md:text-xl">The Forme showroom</p>
        <p className="md:text-xl">
          18 Strandgade, Copenhagen
          <br />
          Tuesday-Friday, 10:00-18:00
          <br />
          Saturday, 11:00-16:00
        </p>
        <small className="block mt-8 text-sm">Private appointments available.</small>
      </div>
    </section>
  );
}
