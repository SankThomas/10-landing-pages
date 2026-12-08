export default function Statement() {
  return (
    <section className="bg-light-green py-20">
      <div className="max-width px-8">
        <article>
          <span className="eyebrow">05 / More ride. Less worry.</span>
          <h2 className="mt-6">Built for the long run.</h2>
        </article>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <article className="space-y-3.5">
            <span className="eyebrow">Keep moving</span>
            <h3 className="text-4xl">Service, sorted.</h3>
            <p>
              Local service partners, replaceable components, and a real support
              team. We keep you on the road, not on hold.
            </p>
          </article>

          <article className="space-y-3.5">
            <span className="eyebrow">A good start</span>
            <h3 className="text-4xl">Ready when you are.</h3>
            <p>
              Delivered 95% assembled with the tools you need. A short setup
              guide gets you from box to first ride.
            </p>
          </article>

          <article className="space-y-3.5">
            <span className="eyebrow">Stand behind it</span>
            <h3 className="text-4xl">Two-year cover.</h3>
            <p>
              A two-year warranty on frame, motor, and electronics. Clear terms.
              Straightforward support.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
