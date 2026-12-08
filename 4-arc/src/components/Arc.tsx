import { ArrowUpRight } from "lucide-react";

const arcs = [
  {
    image: "/arc-one.png",
    title: "Arc one",
    price: "€2,490",
    description:
      "The original diamond frame. Purposeful, precise, ready for anything.",
  },
  {
    image: "/arc-one-step.png",
    title: "Arc one step",
    price: "€2,590",
    description:
      "A lower step-through frame. Easy on, easy off, all the same attitude.",
  },
];

export default function Arc() {
  return (
    <section className="max-width py-20 px-8">
      <div className="space-y-6">
        <span className="eyebrow">04 / One city. Two ways in.</span>
        <div className="grid md:grid-cols-[1.1fr_0.4fr] gap-8">
          <h2>Find your Arc.</h2>
          <p>
            The same electric heart. A frame that fits the way you move.
            Available in two sizes and two finishes.
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 mt-10">
        {arcs.map((feature, index) => (
          <article key={index}>
            <img src={feature.image} alt={feature.title} className="w-full" />
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-4xl">{feature.title}</h3>
                <span className="text-text lg:text-xl">{feature.price}</span>
              </div>
              <p className="lg:text-lg">{feature.description}</p>

              <button className="btn-green">Configure your ride <ArrowUpRight className="inline size-4" /></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
