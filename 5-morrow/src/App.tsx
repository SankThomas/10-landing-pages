import { ArrowRight } from "lucide-react";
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
  const [cartCount, setCartCount] = useState(0);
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
        cartCount={cartCount}
        setCartCount={setCartCount}
      />
      <Hero scrollTo={scrollTo} />

      <Product scrollTo={scrollTo} />

      <SplitSection setShowSubscribe={setShowSubscribe} scrollTo={scrollTo} />

      <section className="dark-band">
        <p className="eyebrow">A little closer. A lot more care.</p>
        <h2>
          Let the coffee
          <br />
          <em>be itself.</em>
        </h2>
        <div className="dark-band-copy">
          <p>
            Every coffee has something to say. We’re just trying to get out—not
            cover it up.
          </p>
          <p>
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
            Coffee for your
            <br />
            kind of place.
          </p>
          <h2>
            Good coffee,
            <br />
            <em>wherever you are.</em>
          </h2>
        </div>
        <div>
          <p>
            Opening a cafe? Feeding a studio? We help good people serve great
            coffee—with training, equipment, and a whole lotta care on the other
            end of the line.
          </p>
          <button
            className="button button-dark"
            onClick={() => setShowSubscribe(true)}
          >
            Let’s talk coffee <ArrowRight size={15} />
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
