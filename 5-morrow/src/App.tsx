import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Journal from "./components/Journal";
import Location from "./components/Location";
import Modal from "./components/Modal";
import Product from "./components/Product";
import SplitSection from "./components/SplitSection";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSubscribe, setShowSubscribe] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubscribe = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <main>
      <div className="announcement">
        Freshly roasted, never rushed. Free shipping on orders over $30.
      </div>

      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        scrollTo={scrollTo}
      />
      <Hero scrollTo={scrollTo} />

      <Product scrollTo={scrollTo} />

      <SplitSection setShowSubscribe={setShowSubscribe} scrollTo={scrollTo} />

      <section className="dark-band">
        <div>
          <p className="eyebrow">A little closer. A lot more care.</p>
          <h2 className="lg:text-7xl">
            Let the coffee
            <br />
            be itself.
          </h2>
        </div>
        
        <div className="dark-band-copy">
          <p className="text-base lg:text-lg xl:text-xl">
            Every coffee has something to say. We roast to bring it out—not cover it up. Small batches, daily tasting, and enough curiosity to keep getting better.
          </p>
          <p className="text-base lg:text-lg">
            Small batches, daily tasting, and enough curiosity to keep getting
            better.
          </p>
        </div>
      </section>

      <Journal />

      <Location scrollTo={scrollTo} />

      <section className="section section-light contact-section">
        <div>
          <p className="eyebrow">
            Good things are better shared
          </p>
          <h2 className="lg:text-7xl">
            Coffee for your
            <br />
            kind of place.
          </h2>
        </div>
        <div>
          <p className="text-base lg:text-lg xl:text-xl mb-8">
            Opening a café? Feeding a studio? We help good people serve great coffee—with training, equipment advice, and a reliable roast on the other end of the phone.
          </p>
          <button
            className="button button-dark"
            onClick={() => setShowSubscribe(true)}
          >
            Let’s talk wholesale <ArrowUpRight size={15} />
          </button>
        </div>
      </section>

      <CTA scrollTo={scrollTo} />

      <Footer scrollTo={scrollTo} setShowSubscribe={setShowSubscribe} />

      <Modal
        subscribed={subscribed}
        showSubscribe={showSubscribe}
        setShowSubscribe={setShowSubscribe}
        handleSubscribe={handleSubscribe}
        email={email}
        setEmail={setEmail}
      />
    </main>
  );
}
