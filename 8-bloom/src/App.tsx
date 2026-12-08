import { useState } from "react";
import { ArrowRight, Menu, Minus, Plus, X } from "lucide-react";
import { faqs, products } from "./data";
import ProductArt from "./ProductArt";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const scrollToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  const handleSubscribe = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <main className="container">
      <div className="announcement">
        Thoughtful skin care, grown for everyday life <ArrowRight size={13} />
      </div>
      <header className="header">
        <a className="logo" href="#top" aria-label="Bloom home">
          bloom<span>®</span>
        </a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#shop" onClick={() => setMenuOpen(false)}>
            Shop all
          </a>
          <a href="#products" onClick={() => setMenuOpen(false)}>
            Our ingredients
          </a>
          <a href="#story" onClick={() => setMenuOpen(false)}>
            Our beginnings
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            Good questions
          </a>
        </nav>
        <div className="header-actions">
          <button className="text-button" onClick={() => setQuizOpen(true)}>
            Find your routine <ArrowRight size={14} />
          </button>
          <button className="bag-button" onClick={scrollToProducts}>
            Bag <span>0</span>
          </button>
        </div>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Plant-made. People-approved.</p>
          <h1>
            Good for
            <br />
            your skin.
            <br />
            <em>Rooted in</em>
            <br />
            nature.
          </h1>
          <p className="lede">
            Everyday essentials with thoughtful ingredients and a lighter
            footprint. A little less in your routine. A little more to love.
          </p>
          <button className="lime-button" onClick={scrollToProducts}>
            Meet your new routine <ArrowRight size={15} />
          </button>
          <p className="fine-print">Free shipping on orders over $50</p>
        </div>
        <div className="hero-art">
          <div className="hero-sun" />
          <div className="hero-leaf leaf-a" />
          <div className="hero-leaf leaf-b" />
          <div className="hero-product">
            <span>bloom</span>
            <small>botanical care</small>
          </div>
          <div className="hero-jar">
            <span>
              clean
              <br />
              skin
            </span>
          </div>
          <div className="hero-caption">
            The daily skin set
            <br />
            <small>soft, simple, steady</small>
          </div>
        </div>
      </section>

      <section className="product-section section-pad" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Good things, grown daily</p>
            <h2>Meet your daily greens.</h2>
          </div>
          <p>
            Thoughtfully formulated essentials that make
            <br className="desktop-only" /> caring for your skin feel
            refreshingly simple.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <ProductArt kind={product.kind} />
              <p className="product-category">
                {product.kind} / daily essential
              </p>
              <h3>{product.name}</h3>
              <p>{product.detail}</p>
              <div className="product-footer">
                <strong>{product.price}</strong>
                <button onClick={scrollToProducts}>
                  Add to bag <Plus size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ingredient-section" id="story">
        <div className="ingredient-art">
          <div className="aloe aloe-one" />
          <div className="aloe aloe-two" />
          <div className="aloe aloe-three" />
          <span className="watermark">ALOE</span>
        </div>
        <div className="ingredient-copy">
          <p className="eyebrow">A little plant power</p>
          <h2>
            Nature brings
            <br />
            the good stuff.
            <br />
            <em>We do the thinking.</em>
          </h2>
          <p>
            We pair familiar botanicals with well-studied skin ingredients.
            Every formula is made to feel good in the moment, and keep doing
            good over time.
          </p>
          <button
            className="lime-button"
            onClick={() =>
              document
                .getElementById("faq")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            See what’s inside <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="routine-section section-pad">
        <div className="center-heading">
          <p className="eyebrow">It’s your skin, always</p>
          <h2>
            Your skin isn’t a type.
            <br />
            It’s a little world.
          </h2>
          <p>
            Tell us what your skin is feeling today and we’ll point you in the
            right direction.
          </p>
        </div>
        <div className="routine-grid">
          {[
            "Feeling thirsty?",
            "A little sensitive?",
            "Out of balance?",
            "Not quite sure?",
          ].map((title, index) => (
            <button
              className="routine-card"
              key={title}
              onClick={() => setQuizOpen(true)}
            >
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>
                {
                  [
                    "Explore hydration",
                    "Find your calm",
                    "Reset your routine",
                    "Take the quiz",
                  ][index]
                }{" "}
                <ArrowRight size={13} />
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="dark-section section-pad">
        <div>
          <p className="eyebrow light">The good kind of simple</p>
          <h2>
            Less mystery.
            <br />
            <em>More moisture.</em>
          </h2>
          <p>
            We make progress plain. No overpromising, just thoughtful formulas
            and ingredients you can recognize.
          </p>
        </div>
        <div className="ingredient-list">
          <div>
            <strong>Glycerin</strong>
            <span>Helps skin hold onto hydration.</span>
          </div>
          <div>
            <strong>Plant-derived squalane</strong>
            <span>Softens without feeling heavy.</span>
          </div>
          <div>
            <strong>Oat extract</strong>
            <span>A gentle, comforting daily companion.</span>
          </div>
        </div>
      </section>

      <section className="good-habits section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A little goes a long way</p>
            <h2>Good habits can grow.</h2>
          </div>
          <p>
            Small rituals become your best skin days.
            <br />
            Start where you are, keep it simple.
          </p>
        </div>
        <div className="habit-grid">
          {[
            "Keep the good jar",
            "Less packaging, please",
            "Progress, not perfection",
          ].map((title, index) => (
            <div className="habit-card" key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>
                {
                  [
                    "Daily care is just made to stay simple.",
                    "Paper, refillable bottles and less waste.",
                    "Keep checking in and welcoming change.",
                  ][index]
                }
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="split-feature">
        <div className="person-art">
          <div className="person-hair" />
          <div className="person-face" />
          <div className="plant-stems" />
        </div>
        <div className="split-copy">
          <p className="eyebrow">A note from the growers</p>
          <h2>
            Skin care shouldn’t
            <br />
            <em>feel like homework.</em>
          </h2>
          <p>
            It shouldn’t start with fifteen bottles, complicated instructions,
            or a routine you forget by Tuesday. Keep it easy. Keep it yours.
          </p>
          <button className="lime-button" onClick={scrollToProducts}>
            Start with Bloom <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="everyday-section section-pad">
        <div className="window-art">
          <div className="window" />
          <div className="window-products">
            <ProductArt kind="cleanser" />
          </div>
        </div>
        <div className="everyday-copy">
          <p className="eyebrow">The everyday, elevated</p>
          <h2>
            The everyday
            <br />
            <em>good-skin set.</em>
          </h2>
          <p>
            Cleanse, replenish, moisturize. Three essentials, one easy ritual.
          </p>
          <strong>
            $68 <small>for the set</small>
          </strong>
          <button className="lime-button" onClick={scrollToProducts}>
            Shop the set <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="faq-intro">
          <p className="eyebrow">A little more, answered</p>
          <h2>
            Good questions
            <br />
            grow here.
          </h2>
          <p>Still curious? We like that.</p>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <div className="faq-item" key={question}>
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
              >
                <span>{question}</span>
                {activeFaq === index ? <Minus size={17} /> : <Plus size={17} />}
              </button>
              {activeFaq === index && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="newsletter">
        <p className="eyebrow">Good news, from us to you</p>
        <h2>
          Let’s find your
          <br />
          <em>little daily good.</em>
        </h2>
        <p>Thoughtful skin care, occasional notes, and nothing too noisy.</p>
        {subscribed ? (
          <p className="success-message">
            You’re on the list. See you in your inbox.
          </p>
        ) : (
          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              aria-label="Your email address"
            />
            <button type="submit">
              Join us <ArrowRight size={15} />
            </button>
          </form>
        )}
      </section>

      <footer className="site-footer">
        <div>
          <a className="logo" href="#top">
            bloom<span>®</span>
          </a>
          <p>
            Thoughtful care for your skin
            <br />
            and the world around it.
          </p>
        </div>
        <div>
          <strong>Explore</strong>
          <a href="#products">Shop all</a>
          <a href="#story">Our story</a>
          <a href="#faq">FAQs</a>
        </div>
        <div>
          <strong>Say hello</strong>
          <a href="#top">Instagram</a>
          <a href="#top">Pinterest</a>
          <a href="#top">hello@bloom.co</a>
        </div>
        <div>
          <strong>Good to know</strong>
          <a href="#top">Shipping & returns</a>
          <a href="#top">Privacy</a>
          <a href="#top">Accessibility</a>
        </div>
        <p className="copyright">© 2025 Bloom. Thoughtful skin care.</p>
      </footer>

      {quizOpen && (
        <div className="modal-backdrop" onClick={() => setQuizOpen(false)}>
          <div
            className="quiz-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setQuizOpen(false)}
              aria-label="Close quiz"
            >
              <X />
            </button>
            <p className="eyebrow">A tiny skin check-in</p>
            <h2>
              What would feel good
              <br />
              <em>for your skin today?</em>
            </h2>
            <p>
              Choose a feeling and we’ll help you find a simple place to start.
            </p>
            <div className="quiz-options">
              {["More hydration", "A calmer routine", "A fresh start"].map(
                (option) => (
                  <button key={option} onClick={() => setQuizOpen(false)}>
                    {option}
                    <ArrowRight size={15} />
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
