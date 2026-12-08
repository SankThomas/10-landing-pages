import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import { useState } from "react";
import { principles, projects, type Project } from "./data";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All work");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeFilter === "All work"
      ? projects
      : projects.filter((project) => project.type.includes(activeFilter));

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="container">
      <header className="header">
        <button
          className="wordmark"
          onClick={() => scrollTo("top")}
          aria-label="Back to top"
        >
          NORTHLINE
        </button>
        <nav
          className={`main-nav ${menuOpen ? "main-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <button onClick={() => scrollTo("work")}>Projects</button>
          <button onClick={() => scrollTo("practice")}>Practice</button>
          <button onClick={() => scrollTo("approach")}>Approach</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <button className="header-cta" onClick={() => scrollTo("contact")}>
          Start a conversation <ArrowUpRight size={13} />
        </button>
      </header>

      <section id="top" className="hero section-pad">
        <div className="eyebrow-row">
          <span>01 — Northline</span>
          <span>Architecture in context</span>
        </div>
        <h1>
          Places shaped
          <br />
          by purpose.
        </h1>
        <div className="hero-image image-frame">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90"
            alt="Concrete home nestled among trees"
          />
        </div>
        <div className="caption-row">
          <p>
            A house that follows the ground <ArrowUpRight size={12} />
          </p>
          <span>Skagen / 2024</span>
        </div>
      </section>

      <section id="practice" className="intro section-pad ruled-section">
        <div className="section-label">02 — Our position</div>
        <div className="intro-copy">
          <h2>
            Architecture should belong
            <br className="desktop-only" /> to its place—and make
            <br className="desktop-only" /> more possible for its people.
          </h2>
          <p>
            We work across scales and sectors to make thoughtful, enduring
            places. From the first question to the final detail, we listen
            closely, stay curious, and keep the work useful.
          </p>
        </div>
      </section>

      <section id="work" className="work section-pad">
        <div className="section-heading">
          <div>
            <div className="section-label">03 — Selected work</div>
            <h2>A few places we’ve made.</h2>
          </div>
          <div className="filter-group">
            {["All work", "Private", "Civic", "Workplace"].map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "filter-active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <article
              key={project.title}
              className={`project-card project-${index}`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-image image-frame">
                <img src={project.image} alt={project.title} />
                <span className="project-open">
                  <ArrowUpRight size={17} />
                </span>
              </div>
              <div className="project-meta">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="project-details">
                  <span>{project.location}</span>
                  <span>{project.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="approach" className="dark-band section-pad">
        <div className="band-intro">
          <div className="section-label">04 — The approach</div>
          <h2>
            Clear thinking.
            <br />
            Careful making.
          </h2>
          <p>
            At every scale, from first conversation to last detail, we look for
            the simple idea that makes a place feel right.
          </p>
        </div>
        <div className="principles">
          {principles.map(([number, title, text]) => (
            <div className="principle" key={number}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <Plus size={15} />
            </div>
          ))}
        </div>
      </section>

      <section className="studio-feature section-pad">
        <div className="studio-image image-frame">
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=85"
            alt="Design team gathered around a table"
          />
        </div>
        <div className="studio-copy">
          <div className="section-label">05 — The studio</div>
          <h2>
            Different minds.
            <br />
            Shared purpose.
          </h2>
          <p>
            We are an independent team of architects, designers, and makers. A
            small studio with a wide point of view.
          </p>
          <button className="text-button" onClick={() => scrollTo("contact")}>
            Meet the studio <ArrowUpRight size={13} />
          </button>
        </div>
      </section>

      <section className="manifesto section-pad ruled-section">
        <div className="section-label">06 — In short</div>
        <div>
          <h2>
            Build less.
            <br />
            Make what remains matter.
          </h2>
          <p>
            The most important design decisions are often the ones that stay
            quiet. Less distraction. Less material. Less energy. More life for
            the things we build.
          </p>
          <button className="text-button" onClick={() => scrollTo("contact")}>
            Read our way of working <ArrowUpRight size={13} />
          </button>
        </div>
      </section>

      <section className="one-idea section-pad">
        <div className="section-label">07 — One idea</div>
        <div className="one-idea-grid">
          <h2>
            One idea.
            <br />
            Every scale.
          </h2>
          <div className="table-list">
            {principles.map(([num, title, text]) => (
              <div className="table-row" key={num}>
                <strong>{title}</strong>
                <span>{text}</span>
                <small>↗</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="practice-list section-pad ruled-section">
        <div className="section-heading">
          <h2>From the practice.</h2>
          <span className="section-label">Notes & news ↗</span>
        </div>
        {[
          "Foundry Works: a second life in brick",
          "What a physical model can still teach us",
          "The threshold as a place to stay",
        ].map((item, index) => (
          <button className="news-row" key={item}>
            <span>0{index + 1}</span>
            <strong>{item}</strong>
            <small>
              {index === 0 ? "Project note" : "Journal"}{" "}
              <ArrowUpRight size={13} />
            </small>
          </button>
        ))}
      </section>

      <footer id="contact" className="footer section-pad">
        <div className="section-label">08 — Start a conversation</div>
        <div className="footer-main">
          <h2>
            What could
            <br />
            we make
            <br />
            possible?
          </h2>
          <div className="footer-action">
            <p>
              Every project begins with a conversation. Tell us what you’re
              thinking about.
            </p>
            <button
              className="header-cta"
              onClick={() =>
                (window.location.href = "mailto:hello@northline.studio")
              }
            >
              hello@northline.studio <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <strong>NORTHLINE</strong>
          <span>© 2024 Northline Studio</span>
          <span>Copenhagen / Denmark</span>
          <button onClick={() => scrollTo("top")}>Back to top ↑</button>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project"
            >
              <X size={18} />
            </button>
            <img src={selectedProject.image} alt={selectedProject.title} />
            <div className="modal-content">
              <div>
                <div className="section-label">{selectedProject.type}</div>
                <h2>{selectedProject.title}</h2>
              </div>
              <p>
                {selectedProject.description} Located in{" "}
                {selectedProject.location}, completed {selectedProject.year}.
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
