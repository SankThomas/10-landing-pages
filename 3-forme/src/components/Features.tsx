import { ArrowUpRight } from 'lucide-react';
import { images } from '../data';

export default function Features({
  setNewsletterOpen,
}: {
  setNewsletterOpen: (open: boolean) => void;
}) {
  return (
    <section className="feature-section section-pad">
      <div className="feature-image image-frame">
        <img src={images.lounge} alt="Textured lounge chair beside a window" />
      </div>
      <div className="feature-copy">
        <span className="kicker">Object study / No. 014</span>
        <h2>
          A softer kind
          <br />
          of structure.
        </h2>
        <p>
          The Volume Chair balances a generous seat with a beatutifull spare
          frame. A small architecture for the everyday pause.
        </p>
        <div className="spec-list">
          <span>Solid oak, responsibly sourced</span>
          <span>Removable wool upholstery</span>
          <span>W 78 x D 82 x H 72</span>
          <span>Made to order &middot; 6-8 weeks</span>
        </div>
        <button
          className="dark-button bg-rust border-rust"
          onClick={() => setNewsletterOpen(true)}
        >
          Discover volume &middot; €1,240 <ArrowUpRight size={15} />
        </button>
      </div>
    </section>
  );
}
