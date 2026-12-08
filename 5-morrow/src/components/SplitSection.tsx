import { ArrowUpRight } from "lucide-react";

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
          <p className="eyebrow">A good thing, on repeat</p>
          <h2>
            Never meet
            <br />
            <em>an empty jar.</em>
          </h2>
          <p className="text-base lg:text-lg">
            Your favorite coffee, delivered on your rhythm. Choose your beans, tell us how often, and let us take care of the rest.
          </p>

          <p className="text-sm">
            Save 10% on every delivery · Pause or skip anytime
            From £10.80 / 250 g · Freshly roasted to order
          </p>

          <button
            className="button button-dark mt-8"
            onClick={() => setShowSubscribe(true)}
          >
            Build your subscription <ArrowUpRight size={15} />
          </button>
        </div>
        <div className="split-image image-frame">
          <img
            src="/subscription.png"
            alt="Fresh coffee beans and a handwritten note"
            className="w-full"
          />
        </div>
      </section>

      <section id="story" className="split-section section-light py-8">
        <div className="split-copy">
          <p className="eyebrow">Better coffee starts long before us</p>
          <h2>
            Behind every bean,
            <br />
            <em>a whole world.</em>
          </h2>
          <p className="text-base lg:text-lg">
            We buy from importers who share producer stories, traceable lots, and clear pricing. We return to the coffees we love, building relationships one harvest at a time.
          </p>
          <p className="small-rule">
            This season: Huila, Colombia <br />
            Washed Caturra &middot; 1,650–1,900 m <br />
            Notes of red apple, panela, and cocoa
          </p>
          <button className="outline-button justify-center" onClick={() => scrollTo("visit")}>
            Follow the coffee <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="split-image image-frame">
          <img
            src="/coffee-beans.png"
            alt="Coffee farmer holding fresh coffee cherries"
          />
        </div>
      </section>
    </>
  );
}
