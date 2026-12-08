import { ArrowRight } from "lucide-react";

interface SplitSectionProps {
  setShowSubscribe: (open: boolean) => void;
  scrollTo: (name: string) => void;
}

export default function SplitSection({
  setShowSubscribe,
  scrollTo,
}: SplitSectionProps) {
  return (
    <>
      <section className="split-section section-tan">
        <div className="split-copy">
          <p className="eyebrow">A little goes a long way</p>
          <h2>
            Never meet
            <br />
            <em>an empty jar.</em>
          </h2>
          <p>
            Your perfect coffee, delivered on your rhythm. Choose your beans,
            tell us how often, and let us take care of the rest.
          </p>
          <button
            className="button button-dark"
            onClick={() => setShowSubscribe(true)}
          >
            Build your subscription <ArrowRight size={15} />
          </button>
        </div>
        <div className="split-image image-frame">
          <img
            src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=88"
            alt="Fresh coffee beans and a handwritten note"
          />
        </div>
      </section>

      <section id="story" className="split-section story-section section-light">
        <div className="split-image image-frame">
          <img
            src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=88"
            alt="Coffee farmer holding fresh coffee cherries"
          />
        </div>
        <div className="split-copy">
          <p className="eyebrow">Better coffee starts here</p>
          <h2>
            Behind every bean,
            <br />
            <em>a whole world.</em>
          </h2>
          <p>
            We buy from importers who put producer relationships first, and
            roast every coffee with care so its story can shine through.
          </p>
          <p className="small-rule">
            Small batch. Curious always.
            <br />
            Roasted in Philadelphia, 2024.
          </p>
          <button className="outline-button" onClick={() => scrollTo("visit")}>
            Follow the coffee <ArrowRight size={14} />
          </button>
        </div>
      </section>
    </>
  );
}
