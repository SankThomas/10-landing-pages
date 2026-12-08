import { images } from "../data";
import { ArrowUpRight } from "lucide-react";

export default function DarkFeature({
  setNewsletterOpen,
}: {
  setNewsletterOpen: (open: boolean) => void;
}) {
  return (
    <section className="dark-feature">
      <div className="dark-feature-image">
        <img src={images.craft} alt="Hands shaping a wooden surface" />
      </div>
      <div className="dark-feature-copy">
        <span className="kicker">06 / A longer life</span>
        <h2>
          Keep it.
          <br />
          Care for it.
          <br />
          Pass it on.
        </h2>
        <p>
          Good furniture should not end with its first owner. We offer
          replacement parts, reupholstery guidance, and care for every piece we
          make.
        </p>
        <button
          className="light-button bg-rust border-rust"
          onClick={() => setNewsletterOpen(true)}
        >
          Our approach to longevity <ArrowUpRight size={15} />
        </button>
      </div>
    </section>
  );
}
