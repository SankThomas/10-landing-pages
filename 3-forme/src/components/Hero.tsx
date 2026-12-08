import { images } from "../data";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-380">
      <div className="hero-copy px-4">
        <h1>Quiet objects. Lasting presence.</h1>
        <div>
          <div className="eyebrow-row mb-8">
            <span className="text-rust uppercase">
              Collection 006 / In good form
            </span>
          </div>

          <p>
            Furniture for a considered part of your life. Made slowly, to live
            with for a very long time.
          </p>

          <button className="hover:bg-ink mt-6 p-4 font-semibold outline transition hover:text-white">
            Explore the collection{" "}
            <ArrowUpRight size={15} className="ml-1 inline" />
          </button>
        </div>
      </div>

      <div className="hero-image image-frame">
        <img src={images.hero} alt="Sculptural sofa in a sunlit living room" />
      </div>

      <div className="mt-6 px-4 flex flex-wrap items-center justify-between gap-4 text-sm">
        <span className="text-rust uppercase">
          New perspectives on everyday living
        </span>
        <span className="text-ink/70">
          Arc sofa &middot; Fold table &middot; Volume chair
        </span>
      </div>
    </section>
  );
}
