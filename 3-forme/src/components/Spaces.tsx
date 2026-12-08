import { images } from "../data";

export default function Spaces() {
  return (
    <section className="spaces-section section-pad">
      <div className="section-heading">
        <div>
          <span className="kicker">04 / Objects in context</span>
          <h2>
            Space to make it
            <br />
            yours.
          </h2>
        </div>
      </div>
      <div className="spaces-grid">
        <div className="large-space image-frame">
          <img
            src={images.dining}
            alt="Dining room with a wooden table and chairs"
          />
          <span className="image-caption">
            A family apartment, Copenhagen &middot; Line dining collection
          </span>
        </div>
        <div className="small-space image-frame">
          <img
            src={images.detail}
            alt="Quiet corner with a plant and armchair"
          />
          <span className="image-caption">
            An afternoon corner, Aarhus &middot; Volume chair
          </span>
        </div>
      </div>
    </section>
  );
}
