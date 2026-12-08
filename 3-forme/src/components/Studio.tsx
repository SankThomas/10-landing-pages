import { ArrowUpRight } from "lucide-react";
import { images } from "../data";

interface StudioProps {
  setNewsletterOpen: (open: boolean) => void;
}

export default function Studio({ setNewsletterOpen }: StudioProps) {
  return (
    <section id="about" className="split-section stone-section">
      <div className="split-copy">
        <span className="kicker">02 / The studio</span>
        <h2>
          Less, but
          <br />
          <em>more considered.</em>
        </h2>
        <p>
          We begin with a question: what does this object need to be? Then we
          remove everything it doesn't. The result is furniture that feels
          inevitable, not anonymous.
        </p>
        <p className="small-note">
          Designed in Copenhagen. Made with independent workshops across Denmark
          and Portugal.
        </p>
        <button
          className="dark-button bg-rust border-rust"
          onClick={() => setNewsletterOpen(true)}
        >
          Inside the studio <ArrowUpRight size={15} />
        </button>
      </div>
      <div className="split-image">
        <img
          src={images.workshop}
          alt="Craftsperson working on a wooden table"
        />
      </div>
    </section>
  );
}
