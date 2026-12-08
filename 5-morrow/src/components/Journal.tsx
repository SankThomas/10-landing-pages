import { rituals } from "../data";

export default function Journal() {
  return (
    <section id="journal" className="section section-light rituals-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The everyday ritual</p>
          <h2>Good brewing isn’t a secret.</h2>
        </div>
        <p className="heading-note">
          A few simple rituals, a little practice, and coffee that tastes like
          you made it on purpose.
        </p>
      </div>
      <div className="ritual-grid">
        {rituals.map((ritual) => (
          <article className="ritual-card" key={ritual.title}>
            <div className="ritual-image image-frame">
              <img src={ritual.image} alt={ritual.title} />
            </div>
            <p className="eyebrow">01 · brew guide</p>
            <h3>{ritual.title}</h3>
            <p>{ritual.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}