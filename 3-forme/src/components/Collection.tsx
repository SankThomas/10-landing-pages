import { ArrowUpRight } from "lucide-react";
import { products } from "../data";

interface CollectionProps {
  saved: string[];
  toggleSaved: (name: string) => void;
}

export default function Collection({ saved, toggleSaved }: CollectionProps) {
  return (
    <section id="objects" className="products-section section-pad">
      <div className="section-heading">
        <div>
          <span className="kicker">01 / The Collection</span>
          <h2>Made to belong.</h2>
        </div>
        <p>
          A family of useful objects. Distinct on their own, quietly in
          conversation together.
        </p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.name}>
            <div className="product-image image-frame">
              <img src={product.image} alt={product.name} />
              <button
                className={`save-button ${saved.includes(product.name) ? "is-saved" : ""}`}
                onClick={() => toggleSaved(product.name)}
                aria-label={`Save ${product.name}`}
              >
                {saved.includes(product.name) ? "Saved" : "Save"}
              </button>
            </div>
            <div className="product-meta">
              <div>
                <h3>{product.name}</h3>
                <p className="text-ink text-sm">{product.type}</p>
              </div>
              <strong className="text-lg">{product.price}</strong>
            </div>
          </article>
        ))}
      </div>
      <a className="outline-button" href="#contact">
        View all furniture <ArrowUpRight size={15} />
      </a>
    </section>
  );
}
