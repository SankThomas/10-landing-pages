import { ArrowUpRight } from "lucide-react";

export default function Voltaic() {
  return (
    <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
      <article className="space-y-6 px-8 py-12 lg:py-0">
        <span className="eyebrow">01 / Less bike. More possibility.</span>
        <h2 className="mt-8 lg:text-7xl">
          Nothing extra.
          <br />
          Everything <br /> you need.
        </h2>
        <p className="lg:text-xl lg:w-9/12">
          A clean silhouette hides some serious thinking. Integrated lights.
          Internal cabling. A removable battery that charges wherever you do.
          Every detail earns its place.
        </p>
        <small className="block">
          Aerospace-grade aluminium &middot; Belt drive &middot; Hydraulic disc
          brakes
        </small>
        <button className="btn-green mt-8">
          Explore the design <ArrowUpRight className="inline size-4" />
        </button>
      </article>

      <article>
        <img src="/voltaic.png" alt="voltaic bike" className="w-full" />
      </article>
    </section>
  );
}
