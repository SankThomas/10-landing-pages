import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleHelp,
  Globe2,
  Menu,
  Minus,
  MoveRight,
  Play,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import Feature from "./components/Feature";
import FunnelCard from "./components/FunnelCard";
import Step from "./components/Step";
import Plan from "./components/Plan";
import Faq from "./components/Faq";

const navItems = ["Product", "Solutions", "Resources", "Pricing"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [billing, setBilling] = useState("monthly");
  const [activeRange, setActiveRange] = useState("30 days");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <div className="container">
      <header className="header">
        <img
          src="/logo.svg"
          alt="Orbit Analytics"
          onClick={() => scrollTo("top")}
          aria-label="Orbit home"
          className="size-16"
        />

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() =>
                scrollTo(item === "Product" ? "product" : item.toLowerCase())
              }
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="text-button hide-mobile"
            onClick={() => setDialogOpen(true)}
          >
            Sign in
          </button>
          <button
            className="button button-primary header-cta"
            onClick={() => setDialogOpen(true)}
          >
            Start for free <ArrowRight size={14} />
          </button>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() =>
                scrollTo(item === "Product" ? "product" : item.toLowerCase())
              }
            >
              {item}
            </button>
          ))}
          <button onClick={() => setDialogOpen(true)}>Sign in</button>
        </div>
      )}

      <main id="top">
        <section className="hero section-wrap" id="product">
          <div className="eyebrow">Live better. Know more. Grow faster.</div>
          <h1>
            Know what makes <br /> <span>your product click.</span>
          </h1>
          <p className="hero-copy">
            Turn everyday product data into your next clear decision. Analytics
            built for the people building what's next.
          </p>

          <div className="hero-actions">
            <button
              className="button button-primary"
              onClick={() => setDialogOpen(true)}
            >
              Start for free <ArrowRight size={15} />
            </button>

            <button
              className="button button-outline"
              onClick={() =>
                document
                  .getElementById("demo")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <Play size={14} fill="currentColor" /> See Orbit in acton
            </button>
          </div>

          <div className="hero-note">
            <Check size={13} /> No credit card. Free for 14 days.
          </div>

          <div className="dashboard-card">
            <img src="/showcase.jpg" alt="orbit analytics showcase" />
          </div>
        </section>

        <section
          className="proof-strip section-wrap"
          aria-label="Product highlights"
        >
          <div>
            <span>PRODUCT</span>
            <strong>
              One source <p>From first click to lasting habit.</p>
            </strong>
          </div>

          <div>
            <span>ENGINEERING</span>
            <strong>Minutes</strong>
            <p>From a question to a useful answer.</p>
          </div>

          <div>
            <span>DESIGN</span>
            <strong>Zero SQL</strong>
            <p>Curiosity is the only prerequisite.</p>
          </div>

          <div>
            <span>GROWTH</span>
            <strong>One team</strong>
            <p>Make every signal count.</p>
          </div>
        </section>

        <section className="journey section-wrap" id="solutions">
          <div className="section-kicker">A clearer path forward</div>
          <div className="section-heading-row">
            <h2>
              The whole journey.
              <br />
              <span>Not just the last click.</span>
            </h2>
            <p>
              Connect the moments that matter, and discover the patterns hiding
              between them.
            </p>
          </div>

          <div className="feature-grid">
            <Feature
              icon={<CircleHelp size={18} />}
              title="Ask better questions"
              copy="Events alone are just data. Follow curiosity without waiting on a data team."
            />
            <Feature
              icon={<MoveRight size={18} />}
              title="Find the friction"
              copy="See exactly where users stall. Compare paths, impact moments, and turn drop-offs into action."
            />
            <Feature
              icon={<Sparkles size={18} />}
              title="Understand what sticks"
              copy="Build cohorts around real action, then find the habits that keep your best customers coming back."
            />
          </div>
        </section>

        <section className="growth-band" id="demo">
          <div className="section-wrap growth-layout">
            <div>
              <div className="section-kicker">Your next growth opportunity</div>
              <h2>
                What if your
                <br />
                best users are
                <br />
                <span>already here?</span>
              </h2>
              <p>
                Compare self-serve and sales-assisted journeys side by side.
                Find the “aha” moments your team can help more people reach.
              </p>
              <button
                className="button button-primary"
                onClick={() => setDialogOpen(true)}
              >
                Explore funnels <ArrowRight size={15} />
              </button>
            </div>
            <FunnelCard />
          </div>
        </section>

        <section className="shorter section-wrap" id="resources">
          <div className="section-kicker">More signal. Less setup.</div>
          <h2>A shorter route to “let&apos;s do it.”</h2>
          <div className="steps-grid">
            <Step
              number="01"
              title="Capture once"
              copy="A lightweight SDK and a thoughtfully defined event plan keep your data clean from day one."
            />
            <Step
              number="02"
              title="Build a shared view"
              copy="Save reusable, relatable release, and give everyone the context they need."
            />
            <Step
              number="03"
              title="Move together"
              copy="Send a weekly pulse to your team and turn a useful discovery into a measurable experiment."
            />
          </div>
          <div className="signal-row">
            <div>
              <div className="section-kicker">Plans, not more reports</div>
              <h3>
                All your signals.
                <br />
                <span>In one orbit.</span>
              </h3>
              <p>
                Bring in events from your app, warehouse, and billing tools.
                Keep the story together.
              </p>
            </div>
            <div className="chip-cloud">
              {[
                "JavaScript SDK",
                "Python SDK",
                "REST API",
                "PostgreSQL",
                "Webhooks",
                "CSV import",
              ].map((chip) => (
                <span key={chip}>
                  <Check size={12} /> {chip}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="trust-band">
          <div className="section-wrap trust-inner">
            <div>
              <div className="section-kicker light">
                Built for the long view
              </div>
              <h2>
                Your data stays yours.
                <br />
                <span>Always.</span>
              </h2>
            </div>
            <div className="trust-list">
              <p>
                <ShieldCheck size={16} /> Choose EU or US data residency
              </p>
              <p>
                <ShieldCheck size={16} /> Keep access precise with role-based
                permissions
              </p>
              <p>
                <ShieldCheck size={16} /> Set retention policies and honor
                deletion requests
              </p>
            </div>
          </div>
        </section>

        <section className="pricing section-wrap" id="pricing">
          <div className="pricing-intro">
            <div>
              <div className="section-kicker">
                Room to start. Space to scale.
              </div>
              <h2>
                Room to start.
                <br />
                <span>Space to scale.</span>
              </h2>
            </div>
            <p>
              Monthly pricing that follows your event volume, not the size of
              your team.
            </p>
          </div>
          <div className="billing-toggle">
            <button
              className={billing === "monthly" ? "active" : ""}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>
            <button
              className={billing === "yearly" ? "active" : ""}
              onClick={() => setBilling("yearly")}
            >
              Yearly <b>Save 20%</b>
            </button>
          </div>
          <div className="plans">
            <Plan
              name="Starter"
              price={billing === "monthly" ? "$0" : "$0"}
              copy="For a new product finding its rhythm."
              features={[
                "10,000 events / month",
                "Unlimited teammates",
                "Core reports &amp; retention",
              ]}
            />
            <Plan
              featured
              name="Growth"
              price={billing === "monthly" ? "$149" : "$119"}
              copy="For teams turning traction into habits."
              features={[
                "1M events / month",
                "Funnels, cohorts &amp; retention",
                "Priority help &amp; early access",
              ]}
            />
            <Plan
              name="Scale"
              price="Let’s talk"
              copy="For complex products and growing teams."
              features={[
                "Custom event volume",
                "SSO &amp; dedicated onboarding",
                "Flexible data residency",
              ]}
            />
          </div>
        </section>

        <section className="faq section-wrap">
          <div>
            <div className="section-kicker">A little more detail</div>
            <h2>
              Good questions.
              <br />
              <span>Good answers.</span>
            </h2>
            <p>A little clarity before your next step.</p>
          </div>
          <div className="faq-list">
            <Faq
              title="Do I need an engineer to get started?"
              copy="A few thoughtful events are all it takes to begin. Your team can build reports and share insights together."
            />
            <Faq
              title="What happens when I reach my event limit?"
              copy="We notify you before you hit your limit, then help you choose the right next step."
            />
            <Faq
              title="Can I bring historical data?"
              copy="Yes. Import events through the API or a CSV file, with original timestamps and user identifiers."
            />
          </div>
        </section>

        <section className="final-cta">
          <div className="section-kicker">Make your next move clearer</div>
          <h2>
            Good products begin
            <br />
            with better questions.
          </h2>
          <p>
            Find your first insight today. Orbit is free to start, and built to
            grow with you.
          </p>
          <button
            className="button button-primary"
            onClick={() => setDialogOpen(true)}
          >
            Create your workspace <ArrowRight size={15} />
          </button>
        </section>
      </main>

      <footer className="footer section-wrap">
        <div className="footer-brand">
          <img src="/logo.svg" alt="Orbit analytics" className="size-16" />
          <p>
            A clearer picture of your product.
            <br />A better next decision.
          </p>
          <small>&copy; {new Date().getFullYear()} Orbit Analytics</small>
        </div>
        <div className="footer-links">
          <div>
            <b>Product</b>
            <button>Product analytics</button>
            <button>Funnels &amp; retention</button>
            <button>Integrations</button>
          </div>
          <div>
            <b>Learn</b>
            <button>Documentation</button>
            <button>Event planning guide</button>
            <button>Product notes</button>
          </div>
          <div>
            <b>About Orbit</b>
            <button>About us</button>
            <button>Careers</button>
            <button>Contact</button>
          </div>
        </div>
      </footer>

      {dialogOpen && (
        <div className="dialog-backdrop" onClick={() => setDialogOpen(false)}>
          <div className="dialog" onClick={(event) => event.stopPropagation()}>
            <button
              className="dialog-close"
              onClick={() => setDialogOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {submitted ? (
              <div className="success-state">
                <div className="success-icon">
                  <Check />
                </div>
                <h2>You&apos;re on your way.</h2>
                <p>
                  We&apos;ll send your Orbit workspace invite to{" "}
                  <strong>{email}</strong>.
                </p>
                <button
                  className="button button-primary"
                  onClick={() => setDialogOpen(false)}
                >
                  Back to Orbit
                </button>
              </div>
            ) : (
              <>
                <div className="section-kicker">Start seeing clearly</div>
                <h2>Your product has a story.</h2>
                <p className="dialog-copy">
                  Enter your email and we&apos;ll set up a free Orbit workspace
                  for you.
                </p>
                <form onSubmit={handleSubmit}>
                  <label htmlFor="email">Work email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                  />
                  <button className="button button-primary" type="submit">
                    Create workspace <ArrowRight size={15} />
                  </button>
                </form>
                <small>No credit card required. 14 days free.</small>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
