import { ArrowUpRight } from "lucide-react";

export default function Traffic() {
  return (
    <section>
      <article>
        <img src="/less-traffic.png" alt="less traffic" className="w-full" />
      </article>

      <article className="max-width py-20 px-8 grid lg:grid-cols-[0.7fr_0.4fr] gap-8">
        <h2 className="xl:text-8xl">
          Less traffic. <br />
          More life.
        </h2>

        <div>
          <p className="lg:text-xl mb-8">
            The city looks different from a saddle. A favorite shortcut. An
            unexpected coffee stop. A commute that feels like the best part of
            the day.
          </p>
          <small className="text-green">That's the change we ride for. <ArrowUpRight className="inline size-3.5" /></small>
        </div>
      </article>
    </section>
  );
}
 