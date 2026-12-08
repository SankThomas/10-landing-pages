import { ArrowDown, ArrowUpRight, Minus } from "lucide-react";
import {
  experiences,
  images,
  localNotes,
  questions,
  rooms,
} from "../data/siteContent";

export function Hero({ onReserve }) {
  return (
    <section className="relative flex min-h-170 items-end bg-moss text-white md:min-h-195">
      <img
        src={images.hero}
        alt="Hotel overlooking a quiet Mediterranean cove"
        className="absolute inset-0 size-full object-cover object-center opacity-90"
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="relative z-10 mx-auto w-full max-w-360 px-5 pb-20 md:px-12 md:pb-28">
        <p className="eyebrow mb-5 text-white/80">
          A small, coastal house &middot; Alentejo, Portugal
        </p>
        <h1 className="display-title max-w-2xl">
          Somewhere
          <br />
          <i>to simply be.</i>
        </h1>
        <p className="lg:text-lg max-w-sm mt-8">
          Twenty four rooms, an open horizon and time that finally feels like
          your own
        </p>
        <div className="mt-8 flex items-center gap-6">
          <button onClick={onReserve} className="button-light">
            Reserve your stay <ArrowUpRight className="size-4" />
          </button>
          <a
            href="#stay"
            className="hidden text-sm text-white/80 underline-offset-4 hover:underline sm:block"
          >
            Explore the house
          </a>
        </div>
      </div>
      <a
        href="#stay"
        className="absolute bottom-7 right-5 z-10 hidden items-center gap-3 text-sm uppercase stext-white/75 md:flex"
      >
        Scroll to wander <ArrowDown className="size-3" />
      </a>
    </section>
  );
}

export function StayBar({ onReserve }) {
  return (
    <section className="border-b border-line bg-sand" aria-label="Stay dates">
      <div className="mx-auto grid max-w-360 grid-cols-2 divide-x divide-line md:grid-cols-4 md:px-12">
        <div className="px-5 py-5 md:px-0 md:py-6">
          <p className="eyebrow">Check in</p>
          <p className="mt-1 text-sm">
            14 June 2027 <span className="text-ink/40">—</span>{" "}
            <span className="text-ink/55">Select</span>
          </p>
        </div>
        <div className="px-5 py-5 md:pl-10 md:py-6">
          <p className="eyebrow">Check out</p>
          <p className="mt-1 text-sm">
            21 June 2027 <span className="text-ink/40">—</span>{" "}
            <span className="text-ink/55">Select</span>
          </p>
        </div>
        <div className="hidden px-5 py-5 md:block md:pl-10 md:py-6">
          <p className="eyebrow">Guests</p>
          <p className="mt-1 text-sm">
            2 guests <span className="text-ink/40">—</span>{" "}
            <span className="text-ink/55">1 room</span>
          </p>
        </div>
        <button
          onClick={onReserve}
          className="col-span-2 bg-olive px-5 py-5 text-left text-sm font-semibold uppercase stext-white transition-colors hover:bg-moss md:col-span-1 md:my-3 md:ml-10 md:py-3 md:text-center"
        >
          Find your room <ArrowUpRight className="ml-2 inline size-3" />
        </button>
      </div>
    </section>
  );
}

export function HouseIntro() {
  return (
    <section
      id="stay"
      className="mx-auto max-w-360 px-5 py-20 md:px-12 md:py-32"
    >
      <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-24">
        <div>
          <p className="eyebrow">01 / The house / 38° 00' N, 8° 50' W</p>
        </div>
        <div>
          <h2 className="section-title max-w-xl">
            Not far from everything.
            <br />
            <i>A little closer to yourself.</i>
          </h2>
          <div className="mt-8 grid max-w-3xl gap-6 text-ink/65 sm:grid-cols-2">
            <p>
              A quiet house on Portugal's unhurried coast. Built around a
              garden, shaped by the sea, and filled with the simple things done
              well.
            </p>
            <p>
              Come for the salt air. Stay for long breakfasts, unplanned
              afternoons, and the lovely feeling of having nowhere else to be.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Rooms({ onReserve }) {
  return (
    <section id="rooms" className="bg-sand px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-360">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow">02 / Rest, Beautifully</p>
            <h2 className="section-title mt-4">Your own corner of calm.</h2>
          </div>
          <p className="hidden max-w-64 text-ink/60 md:block">
            Linen, local oak, and light that moves with the day. Every room
            opens to a little more outside.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {rooms.map(([image, price, title, text]) => (
            <article key={title}>
              <div className="image-wrap aspect-[1.15] bg-line">
                <img src={image} alt={title} />
              </div>
              <div className="p-2">
                <p className="eyebrow mt-5">{price}</p>
                <h3 className="mt-2 font-display text-2xl">{title}</h3>
                <p className="mt-2 text-ink/60">{text}</p>
              </div>
            </article>
          ))}
        </div>

        <button
          onClick={onReserve}
          className="mt-8 font-semibold sunderline underline-offset-4 outline p-4 w-52 transition hover:opacity-75"
        >
          Explore all rooms <ArrowUpRight className="ml-1 inline size-4" />
        </button>
      </div>
    </section>
  );
}

export function TableSection() {
  return (
    <section className="grid bg-[#E8E3D5] text-white md:grid-cols-2">
      <div className="image-wrap min-h-100 md:min-h-135">
        <img
          src={images.food}
          alt="Mediterranean food served at an outdoor table"
        />
      </div>
      <div className="flex items-center px-5 py-16 md:px-16 lg:px-24">
        <div>
          <p className="eyebrow text-moss">03 / The table</p>
          <h2 className="section-title mt-5 text-moss">
            Good food.
            <br />
            <i>Even better company.</i>
          </h2>
          <p className="mt-7 max-w-md text-ink">
            Our kitchen follows the fishing boats and the seasons. A generous
            breakfast, something fresh for lunch, and dinners worth lingering
            over—always with room for one more.
          </p>
          <p className="mt-7 max-w-md text-ink text-sm">
            Breakfast 07:30-11:00 · Dinner 18:30-22:00 Non-resident guests are
            warmly welcome.
          </p>

          <a href="#journal" className="button-primary mt-8">
            Meet the kitchen <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function DaysSection() {
  return (
    <section
      id="journal"
      className="mx-auto max-w-360 px-5 py-20 md:px-12 md:py-28"
    >
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="eyebrow">04 / Days, your way</p>
          <h2 className="section-title mt-4">A little less on the agenda.</h2>
        </div>
        <p className="hidden max-w-64 text-ink/60 md:block">
          Join in, wander off, or do nothing at all. Here are a few ways to
          spend the hours.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {experiences.map((experience) => (
          <article key={experience.title}>
            <div className="image-wrap aspect-[1.28]">
              <img src={experience.image} alt={experience.title} />
            </div>
            <p className="eyebrow mt-5">{experience.eyebrow}</p>
            <h3 className="mt-2 font-display text-2xl">{experience.title}</h3>
            <p className="mt-2 text-ink/60">{experience.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Coastline() {
  return (
    <section className="image-wrap relative h-100 md:h-150">
      <img src={images.coast} alt="Wide coastal landscape at golden hour" />
      <div className="absolute inset-0 bg-black/10" />
      <div className="absolute bottom-0 left-0 right-0 flex justify-between border-t border-white/40 px-5 py-4 text-sm uppercase stext-white md:px-12 bg-paper">
        <span>Our favorite kind of crowded.</span>
        <span>
          Praia do Silêncio &middot; A seven-minute walk from your room
        </span>
      </div>
    </section>
  );
}

export function LocalNotes() {
  return (
    <section className="mx-auto max-w-360 px-5 py-20 md:px-12 md:py-28">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow">05 / Beyond the gate</p>
          <h2 className="section-title mt-5">
            A place we love.
            <br />
            <i>People we know.</i>
          </h2>
          <p className="mt-6 max-w-sm">
            A few personal recommendations from the team. Nothing rushed,
            nothing packaged.
          </p>
          <button className="mt-7 border border-ink/30 px-5 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-white">
            Read our local notes <ArrowUpRight className="ml-2 inline size-3" />
          </button>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {localNotes.map((item, index) => (
            <button
              key={item}
              className="flex w-full items-center justify-between py-5 text-left"
            >
              <div>
                <p className="eyebrow">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{item.title}</h3>
                <p className="text-moss/80 mt-4">{item.description}</p>
              </div>
              <ArrowUpRight className="size-4 text-olive" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StayLonger({ onReserve }) {
  return (
    <section className="bg-sand px-5 py-20 md:px-12 md:py-24">
      <div className="mx-auto flex gap-8 items-center justify-between">
        <div>
          <p className="eyebrow">The shoulder-season stay</p>
          <h2 className="section-title mt-5">Stay a little longer.</h2>
          <p className="mt-4 max-w-2xl">
            Three nights by the sea, a welcome supper, and a leisurely late
            checkout. For the months when the coast feels like a secret.
          </p>
        </div>

        <div>
          <h2 className="section-title">From €660 for two</h2>
          <p className="text-moss/70 my-8 max-w-80">
            March-May & October-November Three nights &middot; Breakfast
            included Subject to availability
          </p>

          <button onClick={onReserve} className="button-primary shrink-0">
            Explore the slow stay <ArrowUpRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <div className="px-5 py-20 md:px-12 md:py-24 grid md:grid-cols-[.7fr_1.1fr]">
      <div className="space-y-4">
        <p className="eyebrow">A few useful details</p>
        <h2 className="section-title">Before you drift our away.</h2>
        <p>A little clarity before your next step.</p>
      </div>

      <div>
        {questions.map((quest) => (
          <article
            key={quest.question}
            className="border-t border-t-moss/30 py-6"
          >
            <h3 className="font-bold text-lg mb-4 flex items-center justify-between">
              {quest.question} <Minus className="size-4" />
            </h3>
            <p className="font-normal text-moss/70">{quest.answer}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function CTA() {
  return (
    <section className="bg-moss px-5 py-20 md:px-12 md:py-24 text-center space-y-8">
      <p className="eyebrow">The sea is waiting</p>
      <h2 className="section-title text-white">
        Leave a little room <br /> for doing nothing.
      </h2>
      <button className="button-light">
        Reserve your stay <ArrowUpRight className="ml-1 inline size-4" />
      </button>

      <p className="text-white/60">
        Book direct for our best available rate and a warm personal welcome.
      </p>
    </section>
  );
}
