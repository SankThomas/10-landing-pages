import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">
      <article className="py-4 px-8 max-w-250 space-y-8 flex flex-col items-start justify-center h-full bg-linear-to-r from-black to-black/0">
        <p className="eyebrow">Arc one / All city. No compromise.</p>

        <h1 className="uppercase text-green text-5xl lg:text-6xl xl:text-7xl 2xl:text-9xl 2xl:leading-32">
          Take back
          <br />
          your city
        </h1>

        <p className="text-text md:text-lg lg:text-xl md:max-w-sm">
          A beautifully engineered electric ride. Built for the streets you
          know—and the freedom you forgot.
        </p>

        <button className="btn-green">
          Meet Arc One <ArrowUpRight size={16} className="inline" />
        </button>
      </article>
    </section>
  );
}
