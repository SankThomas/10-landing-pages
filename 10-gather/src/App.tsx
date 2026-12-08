import { useState } from "react";
import { ArrowRight, Check, Menu, MoveUpRight, X } from "lucide-react";
import { features, moments } from "./data";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const openModal = () => {
    setSubmitted(false);
    setModalOpen(true);
  };

  const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="container">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="gather home">
          <span>gather</span>
          <sup>®</sup>
        </a>
        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#why" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <a href="#places" onClick={() => setMenuOpen(false)}>
            Places
          </a>
          <a href="#agenda" onClick={() => setMenuOpen(false)}>
            What you get
          </a>
          <a href="#questions" onClick={() => setMenuOpen(false)}>
            Resources
          </a>
        </nav>
        <button className="nav-cta" onClick={openModal}>
          Plan your offsite <ArrowRight size={14} />
        </button>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section className="hero section-pad" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Meet better. Think bigger. Feel closer.</p>
          <h1>
            Less planning.
            <br />
            <em>More being</em>
            <br />
            together.
          </h1>
          <p className="hero-text">
            Thoughtful team offsites, without the 42 open tabs. We handle the
            details. Your people make the memories.
          </p>
          <button className="primary-button" onClick={openModal}>
            Plan your offsite <ArrowRight size={16} />
          </button>
          <p className="fine-print">
            For teams of 4–100. No heavy lifting required.
          </p>
        </div>
        <div className="hero-art art-frame">
          <div className="art-sun" />
          <div className="art-table" />
          <div className="art-person person-a" />
          <div className="art-person person-b" />
          <div className="art-person person-c" />
          <div className="art-person person-d" />
          <div className="art-note">
            <Check size={14} />
            <span>Good people, great conversations</span>
          </div>
        </div>
      </section>

      <section className="yellow-band section-pad" id="why">
        <div>
          <p className="eyebrow">The reason we gather</p>
          <h2>
            Some things
            <br />
            just happen
            <br />
            <em>in person.</em>
          </h2>
        </div>
        <div className="band-copy">
          <p>
            The conversation after the workshop. The colleague who becomes a
            friend. The idea that finally clicks when you make room for it.
          </p>
          <p>Things a meeting link can’t carry.</p>
          <div className="mini-stats">
            <span>
              Real connection <b>↗</b>
            </span>
            <span>
              Shared direction <b>↗</b>
            </span>
            <span>
              Room to recharge <b>↗</b>
            </span>
          </div>
        </div>
      </section>

      <section className="section-pad feature-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A little less screen time</p>
            <h2>
              You bring the people.
              <br />
              <em>We bring it together.</em>
            </h2>
          </div>
          <p>
            One point of contact, one clear plan, and a whole lot less
            back-and-forth.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article
              className={`feature-card ${feature.color}`}
              key={feature.title}
            >
              <span className="card-number">
                0{features.indexOf(feature) + 1}
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
              <a href="#places">
                See how it works <MoveUpRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad places-section" id="places">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A place that feels different</p>
            <h2>
              A setting that sets
              <br />
              <em>the tone.</em>
            </h2>
          </div>
          <p>
            Change your surroundings, and enough might change to make the day
            worthwhile.
          </p>
        </div>
        <div className="places-grid">
          {moments.map((moment) => (
            <article className="place-card" key={moment.title}>
              <div className={`place-art ${moment.tone}`}>
                <span className="art-label">gather outside</span>
                <span className="art-spark">✦</span>
              </div>
              <h3>{moment.title}</h3>
              <p>{moment.body}</p>
              <a href="#agenda">
                Explore the possibilities <ArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="lavender-band section-pad" id="agenda">
        <div className="agenda-copy">
          <p className="eyebrow">A good agenda leaves room</p>
          <h2>
            A good agenda
            <br />
            <em>leaves room.</em>
          </h2>
          <p>
            We’ll take care of the details, so your team has the space to be
            present, curious, and themselves.
          </p>
          <button className="primary-button" onClick={openModal}>
            Build an agenda <ArrowRight size={16} />
          </button>
        </div>
        <div className="agenda-card">
          <div className="agenda-top">
            <b>day 1. together</b>
            <span>gather</span>
          </div>
          {[
            "Coffee & a warm start",
            "The big group workshop",
            "A longer lunch, together",
            "Choose your own adventure",
            "Dinner outside the table",
          ].map((item, index) => (
            <div className="agenda-row" key={item}>
              <time>
                {["09:00", "10:30", "12:30", "15:00", "19:00"][index]}
              </time>
              <span className={`agenda-pill pill-${index}`}>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad little-things">
        <p className="eyebrow">Small details, big difference</p>
        <h2>
          All the little things.
          <br />
          <em>And the really big ones.</em>
        </h2>
        <div className="little-grid">
          {[
            "The right place",
            "Food for everyone",
            "The moving parts",
            "The good bits",
          ].map((title, index) => (
            <article key={title}>
              <span>{["◎", "◌", "✦", "⌁"][index]}</span>
              <h3>{title}</h3>
              <p>
                {
                  [
                    "The setting, timing, weather, meeting rooms and coffee. Nothing gets missed.",
                    "Menus that work for everyone, in the room and around the table.",
                    "Travel, timing, local favorites, and a plan that doesn’t feel over-planned.",
                    "Facilities, thoughtful moments, and people who make the day feel easy.",
                  ][index]
                }
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="peach-band section-pad">
        <div className="team-art art-frame">
          <div className="window-grid" />
          <div className="art-table" />
          <div className="art-person person-a" />
          <div className="art-person person-b" />
          <div className="art-person person-c" />
        </div>
        <div>
          <p className="eyebrow">A little less office</p>
          <h2>
            One team.
            <br />
            Three days.
            <br />
            <em>A fresh start.</em>
          </h2>
          <p>
            {" "}
            A 3-day team offsite, made for thoughtful people who care about each
            other and what comes next.
          </p>
          <button className="primary-button" onClick={openModal}>
            Make it happen <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <section className="section-pad questions" id="questions">
        <div>
          <p className="eyebrow">Not every offsite should look alike.</p>
          <h2>
            Not every office
            <br />
            <em>should look alike.</em>
          </h2>
        </div>
        <div className="question-list">
          {[
            "The leadership reset",
            "The celebrate-and-recharge",
            "The good questions",
          ].map((question) => (
            <button key={question} onClick={openModal}>
              <span>
                <b>{question}</b>
                <small>
                  Something thoughtful for your team, tailored around what you
                  need right now.
                </small>
              </span>
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
      </section>

      <section className="yellow-band final-cta section-pad">
        <p className="eyebrow">The very next big moment</p>
        <h2>
          Your next great team moment
          <br />
          <em>starts here.</em>
        </h2>
        <p>Tell us what you’re thinking. We’ll take it from there.</p>
        <button className="dark-button" onClick={openModal}>
          Let’s plan your offsite <ArrowRight size={16} />
        </button>
      </section>

      <footer className="footer section-pad">
        <div className="brand">
          gather<sup>®</sup>
          <small>Thoughtfully planned. Genuinely together.</small>
        </div>
        <div>
          <b>THE GOOD STUFF</b>
          <a href="#why">How it works</a>
          <a href="#places">Places</a>
          <a href="#agenda">What you get</a>
        </div>
        <div>
          <b>KEEP IN TOUCH</b>
          <a href="#questions">Instagram</a>
          <a href="#questions">LinkedIn</a>
          <a href="#questions">Newsletter</a>
        </div>
        <div>
          <b>THE FINE PRINT</b>
          <a href="#top">Privacy</a>
          <a href="#top">Terms</a>
          <a href="#top">Contact</a>
        </div>
      </footer>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setModalOpen(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            {submitted ? (
              <div className="success-state">
                <div className="success-icon">
                  <Check size={28} />
                </div>
                <h2>We’ll take it from here.</h2>
                <p>
                  Thanks for sharing. A real person from our team will be in
                  touch soon.
                </p>
                <button
                  className="primary-button"
                  onClick={() => setModalOpen(false)}
                >
                  Back to the page <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow">Make the next moment count</p>
                <h2>
                  Let’s plan something
                  <br />
                  <em>worth gathering for.</em>
                </h2>
                <form onSubmit={submitForm}>
                  <label>
                    Your work email
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                    />
                  </label>
                  <label>
                    What are you planning?
                    <select defaultValue="">
                      <option value="" disabled>
                        Select one
                      </option>
                      <option>A team offsite</option>
                      <option>A leadership retreat</option>
                      <option>A celebration</option>
                    </select>
                  </label>
                  <button className="primary-button" type="submit">
                    Start a conversation <ArrowRight size={16} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
