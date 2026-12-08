export default function Materials() {
  return (
    <section className="material-section stone-section section-pad">
      <div className="section-heading">
        <div>
          <span className="kicker">03 / Material Matters</span>
          <h2>
            Honest from the
            <br />
            inside out.
          </h2>
        </div>
        <p>
          Nothing hidden. Nothing pretending. Materials chosen for the way they
          feel today, and the character they gain tomorrow.
        </p>
      </div>
      <div className="swatch-grid">
        {["Natural oak", "Smoked ash", "Woven wool", "Brushed steel"].map(
          (material, index) => (
            <div className="swatch" key={material}>
              <div className={`swatch-color swatch-${index + 1}`} />
              <h3>{material}</h3>
              <p className="text- text-sm">
                {
                  [
                    "Open grain. Warm to the touch.",
                    "Deep tone. Distinct character.",
                    "Tactile. Naturally resilient.",
                    "Precise. Quietly reflective.",
                  ][index]
                }
              </p>
            </div>
          ),
        )}
      </div>
    </section>
  );
}
