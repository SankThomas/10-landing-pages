import { ArrowUpRight, Check } from "lucide-react";

export default function Footer({ subscribed, onSubscribe }) {
  return (
    <footer className="bg-sand px-5 py-16 text-moss md:px-12 md:py-24">
      <div className="mx-auto grid max-w-360 gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <a href="#top">
            <img src="/footer-logo.svg" alt="solace" />
          </a>
          <p className="mt-4 max-w-56 leading-5 text-moss/60">
            A small house. An open horizon. A slower kind of stay.
          </p>
          <p className="mt-10 text-sm text-moss/60">
            stay@solace.example &middot; +351 269 000 024
          </p>
        </div>
        <div>
          <p className="eyebrow text-moss">The house</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-moss/75">
            <a href="#stay">Our rooms</a>
            <a href="#rooms">Our table</a>
            <a href="#journal">The garden</a>
            <a href="#">A sense of place</a>
          </div>
        </div>
        <div>
          <p className="eyebrow text-moss">Your stay</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-moss/75">
            <span>Find us</span>
            <span>Offers</span>
            <span>Useful details</span>
            <span>Gift a stay</span>
          </div>
        </div>
        <div>
          <p className="eyebrow text-moss">Stay in touch</p>
          <p className="mt-5 text-sm text-moss/60">Letters from the coast</p>
          <p className="mt-5 text-sm text-moss/60">Instagram</p>
          <p className="mt-5 text-sm text-moss/60">Contact us</p>
          {subscribed ? (
            <p className="mt-4 flex items-center gap-2 text-sm text-moss">
              <Check className="size-4 text-olive" /> You are on the list.
            </p>
          ) : (
            <form
              className="mt-4 flex border-b border-white/30 pb-2"
              onSubmit={onSubscribe}
            >
              <input
                required
                type="email"
                placeholder="Your email"
                aria-label="Your email"
                className="min-w-0 flex-1 bg-transparent text-sm text-moss outline-none placeholder:text-moss/40 border-b border-b-moss/30"
              />
              <button aria-label="Subscribe">
                <ArrowUpRight className="size-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap mt-16 text-sm text-moss/75 border-t pt-16 border-t-moss/30">
        <p>&copy; {new Date().getFullYear()} solace.</p>

        <ul className="flex items-center gap-4">
          <li>Privacy policy</li>
          <li>Terms</li>
          <li>Accessibility</li>
        </ul>
      </div>
    </footer>
  );
}
