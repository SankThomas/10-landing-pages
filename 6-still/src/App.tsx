import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Menu,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { features, practices } from "./data";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const openModal = () => {
    setSubmitted(false);
    setModalOpen(true);
  };

  return (
    <div className="container">
      <header className="header">
        <a className="brand" href="#top" aria-label="still home">
          still<span>·</span>
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <a href="#practices" onClick={() => setMenuOpen(false)}>
            Practices
          </a>
          <a href="#stories" onClick={() => setMenuOpen(false)}>
            Our team
          </a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>
            Membership
          </a>
        </nav>
        <button className="header-cta" onClick={openModal}>
          Find your moment <ArrowRight size={14} />
        </button>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy">
            <p className="eyebrow">YOUR NEW DAILY RITUAL</p>
            <h1>
              You don't need
              <br />
              to do it all.
              <br />
              <em>
                Just begin
                <br />
                here.
              </em>
            </h1>
            <p className="hero-text">
              A calmer moment is closer than you think. Gentle attention, better
              boundaries, and small practices for real life.
            </p>
            <button className="primary-button" onClick={openModal}>
              Try still for free <ArrowRight size={15} />
            </button>
            <p className="micro-copy">
              No credit card required · private by design
            </p>
          </div>
          <div className="hero-art" aria-label="Still app preview">
            <div className="art-circle circle-lilac" />
            <div className="art-circle circle-sage" />
            <div className="phone">
              <div className="phone-speaker" />
              <div className="phone-screen">
                <div className="screen-top">
                  <span>Good morning, Mia</span>
                  <span>9:41</span>
                </div>
                <p className="screen-question">
                  A little space
                  <br />
                  <strong>for yourself.</strong>
                </p>
                <div className="screen-card">
                  <Sparkles size={14} />
                  <span>
                    Begin again
                    <br />
                    <small>02:14 min</small>
                  </span>
                  <Play size={12} fill="currentColor" />
                </div>
                <p className="screen-label">How are you feeling?</p>
                <div className="mood-row">
                  <span>○</span>
                  <span>◌</span>
                  <span>◉</span>
                  <span>◌</span>
                </div>
                <div className="screen-footer">
                  <span>Home</span>
                  <span>Practice</span>
                  <span>Profile</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="arriving section-pad" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow">WHEREVER YOU ARE</p>
            <h2>
              However you're arriving,
              <br />
              <em>there's room for you.</em>
            </h2>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.eyebrow}>
                <span className="feature-mark">✦</span>
                <h3>{feature.eyebrow}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="routine section-pad">
          <div>
            <p className="eyebrow">A SMALL SHIFT, DAILY</p>
            <h2>
              Start small.
              <br />
              Stay curious.
              <br />
              <em>Come back gently.</em>
            </h2>
            <p className="body-copy">
              Your first week isn't a challenge. It's an invitation to notice
              what a few quiet minutes can change about your day.
            </p>
            <button className="dark-button" onClick={openModal}>
              Meet your practice <ArrowRight size={15} />
            </button>
          </div>
          <div className="routine-list">
            {[
              "Just arrive",
              "Find your breath",
              "A wandering mind is welcome",
              "Begin again",
            ].map((item, index) => (
              <button className="routine-row" key={item}>
                <span>0{index + 1}</span>
                <b>{item}</b>
                <small>
                  {index === 0
                    ? "2 min · settle in"
                    : index === 1
                      ? "5 min · come home"
                      : index === 2
                        ? "6 min · notice kindly"
                        : "3 min · start fresh"}
                </small>
                <ArrowRight size={14} />
              </button>
            ))}
          </div>
        </section>

        <section className="practices section-pad" id="practices">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">A LITTLE PRACTICE</p>
              <h2>
                A little more
                <br />
                <em>possibility.</em>
              </h2>
            </div>
            <p>
              Guided sessions for ordinary days, difficult days,
              <br />
              and days that are a little bit both.
            </p>
          </div>
          <div className="practice-grid">
            {practices.map((practice) => (
              <button className="practice-card" key={practice.label}>
                <div className={`practice-art ${practice.art}`}>
                  <span>{practice.time}</span>
                </div>
                <strong>{practice.label}</strong>
                <small>For the moments that need a little more care.</small>
              </button>
            ))}
          </div>
        </section>

        <section className="day section-pad" id="stories">
          <div className="day-copy">
            <p className="eyebrow">MAKE ROOM FOR TODAY</p>
            <h2>
              Let the day
              <br />
              <em>be done.</em>
            </h2>
            <p className="body-copy">
              Slow down, settle underneath, and allow today to simply be what it
              was.
            </p>
            <button className="dark-button" onClick={openModal}>
              Take a breath <ArrowRight size={15} />
            </button>
          </div>
          <div className="bed-art">
            <div className="window" />
            <div className="lamp">
              <i />
            </div>
            <div className="bed" />
          </div>
        </section>

        <section className="voice section-pad">
          <div className="breath-orbit">
            <div className="breath-inner">
              Breathe in
              <br />
              <small>hold softly</small>
            </div>
          </div>
          <div>
            <p className="eyebrow">A VOICE YOU CAN COME BACK TO</p>
            <h2>
              One breath.
              <br />
              <em>Then another.</em>
            </h2>
            <p className="body-copy">
              Get comfortable. Let your shoulders soften. Breathe in for four
              counts, then out for six. No need for fancy anything. Repeat for a
              minute. It feels good.
            </p>
            <button className="outline-button" onClick={openModal}>
              Meet your teacher <ArrowRight size={15} />
            </button>
          </div>
        </section>

        <section className="quote section-pad">
          <div className="quote-art">
            <div className="meditation-person" />
          </div>
          <div>
            <p className="eyebrow">A VOICE YOU CAN TRUST</p>
            <h2>
              "The point isn't to empty your mind.
              <br />
              It's to meet yourself with a little more kindness."
            </h2>
            <p className="body-copy">Maya Ellis · Meditation teacher</p>
            <button className="outline-button" onClick={openModal}>
              Meet Maya <ArrowRight size={15} />
            </button>
          </div>
        </section>

        <section className="pricing section-pad" id="pricing">
          <div>
            <p className="eyebrow">A LITTLE SPACE, MONTHLY</p>
            <h2>
              Make space for
              <br />
              <em>yourself.</em>
            </h2>
            <p className="body-copy">
              One membership, the whole still library. New practices, offline
              listening, and a pause that belongs to you.
            </p>
          </div>
          <div className="price-card">
            <p>STILL MEMBERSHIP</p>
            <div className="price">
              £39<span>.99 / year</span>
            </div>
            <small>That's about £3.33 a month. First 7 days free.</small>
            <button className="primary-button" onClick={openModal}>
              Start your free week <ArrowRight size={15} />
            </button>
          </div>
        </section>

        <section className="faq section-pad">
          <div>
            <p className="eyebrow">A FEW GOOD QUESTIONS</p>
            <h2>
              It's okay to
              <br />
              <em>have questions.</em>
            </h2>
            <p className="body-copy">A little clarity before your next step.</p>
          </div>
          <div className="faq-list">
            {[
              "What if I’ve never meditated before?",
              "Do I have to practice every day?",
              "Can I listen without an internet connection?",
              "What does still include?",
            ].map((question) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={16} />
                </summary>
                <p>
                  Still is made to meet you where you are. There’s no perfect
                  way to begin, and every practice can be as short or spacious
                  as you need.
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta section-pad">
          <p className="eyebrow">A MOMENT TO BEGIN</p>
          <h2>
            You can begin
            <br />
            <em>exactly as you are.</em>
          </h2>
          <p>
            Take a breath. Make a little room. Your next week of still is
            waiting.
          </p>
          <button className="dark-button" onClick={openModal}>
            Try still for free <ArrowRight size={15} />
          </button>
        </section>
      </main>

      <footer className="footer section-pad">
        <div>
          <a className="brand" href="#top">
            still<span>·</span>
          </a>
          <p>Small moments. A little more room for life.</p>
        </div>
        <div className="footer-links">
          <div>
            <b>YOUR PRACTICE</b>
            <a href="#how-it-works">How it works</a>
            <a href="#practices">Practices</a>
            <a href="#pricing">Membership</a>
          </div>
          <div>
            <b>ABOUT STILL</b>
            <a href="#stories">Our team</a>
            <a href="#stories">Our story</a>
            <a href="#top">Journal</a>
          </div>
          <div>
            <b>KEEP IN TOUCH</b>
            <a href="mailto:hello@still.today">hello@still.today</a>
            <a href="#top">Instagram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2024 still</span>
          <span>Made with care · Terms · Privacy</span>
        </div>
      </footer>

      {modalOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setModalOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {submitted ? (
              <div className="success-state">
                <div className="success-icon">
                  <Check size={24} />
                </div>
                <h2>You're on your way.</h2>
                <p>
                  We've saved a quiet place for you. Check your inbox to begin.
                </p>
                <button
                  className="dark-button"
                  onClick={() => setModalOpen(false)}
                >
                  Close <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow">YOUR FIRST WEEK IS ON US</p>
                <h2 id="modal-title">
                  A little space,
                  <br />
                  <em>just for you.</em>
                </h2>
                <p>
                  Enter your email and we'll send you a gentle place to begin.
                </p>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                  <button className="dark-button" type="submit">
                    Start for free <ArrowRight size={15} />
                  </button>
                </form>
                <small>No spam. Just a quieter inbox.</small>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
