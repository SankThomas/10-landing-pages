import { features } from "../data";

export default function Features() {
  return (
    <section className="py-20 bg-light-green">
      <div className="max-width px-8">
        <div className="space-y-6">
          <span className="eyebrow">02 / Quiety advanced</span>
          <div className="grid md:grid-cols-[1.1fr_0.4fr] gap-8">
            <h2>Smart where it counts.</h2>
            <p>
              No screen to babysit. No complicated setup. Just intuitive
              technology that disappears into the ride.
            </p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-10">
          {features.map((feature, index) => (
            <article key={index}>
              <img src={feature.image} alt={feature.title} className="w-full" />
              <div className="mt-4 space-y-4">
                <span className="eyebrow">{feature.eyebrow}</span>
                <h3 className="text-4xl">{feature.title}</h3>
                <p className="lg:text-lg">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
