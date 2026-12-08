export default function Modes() {
  return (
    <section className="bg-green py-20">
      <div className="max-width px-8 grid gap-10 lg:grid-cols-[0.7fr_0.9fr]">
        <article className="space-y-6">
          <span className="eyebrow text-dark">03 / Set your pace</span>
          <h2 className="text-dark">
            Three modes. <br /> Your move.
          </h2>
          <p className="text-dark lg:text-lg md:w-96">
            One button on the handlebar. The right amount of help for whatever's
            ahead.
          </p>
        </article>

        <article>
          <div className="border-t border-dark py-8 md:flex items-center">
            <span className="text-dark mb-4 block md:mb-0">01</span>
            <h2 className="text-dark md:ml-12 md:mr-24">ECO</h2>
            <p className="text-dark">
              A little lift. Maximum distance. For the long way home.
            </p>
          </div>

          <div className="border-t border-dark py-8 md:flex items-center">
            <span className="text-dark mb-4 block md:mb-0">02</span>
            <h2 className="text-dark md:ml-12 md:mr-24">CITY</h2>
            <p className="text-dark">
              Balanced, responsive assistance for the everyday commute.
            </p>
          </div>

          <div className="border-t border-dark py-8 md:flex items-center">
            <span className="text-dark mb-4 block md:mb-0">03</span>
            <h2 className="text-dark md:ml-12 md:mr-24">BOOST</h2>
            <p className="text-dark">
              Extra support for climbs, headwinds, and getting up to speed.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
