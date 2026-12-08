export default function Stats() {
  return (
    <section className="bg-light-green py-20 px-8">
      <div className="max-width">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <article>
            <h2 className="text-text text-6xl">80 KM</h2>
            <p className="text-sm text-text mt-4">
              Up to 80 km assisted range<sup>1</sup>
            </p>
          </article>

          <article>
            <h2 className="text-text text-6xl">18.5 KG</h2>
            <p className="text-sm text-text mt-4">
              Light enough for life upstairs
            </p>
          </article>

          <article>
            <h2 className="text-text text-6xl">250 W</h2>
            <p className="text-sm text-text mt-4">Quiet rear-hub motor</p>
          </article>

          <article>
            <h2 className="text-text text-6xl">3.5 H</h2>
            <p className="text-sm text-text mt-4">
              From empty to ready to roll
            </p>
          </article>
        </div>

        <p className="text-xs text-text mt-8">
          <sup>1</sup> Range varies with mode, terrain, rider weight, and
          conditions. 25 km/h assisted speed limit. EU specification.
        </p>
      </div>
    </section>
  );
}
