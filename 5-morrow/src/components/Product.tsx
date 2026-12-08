import { ArrowRight } from "lucide-react";
import { products } from "../data";

interface ProductProps {
  scrollTo: (name: string) => void;
}

export default function Product({ scrollTo }: ProductProps) {
  return (
    <section id="shop" className="section section-light product-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Find your next favorite</p>
          <h2>Your next favorite cup.</h2>
        </div>
        <p className="heading-note">
          For an easygoing house blend to something a little more unexpected.
          Your morning starts here.
        </p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.name}>
            <div className="product-image image-frame">
              <img src={product.image} alt={`${product.name} coffee bag`} />
            </div>
            <div className="product-meta">
              <p className="eyebrow">{product.roast} · 12 oz</p>
              <h3>{product.name}</h3>
              <p>{product.note}</p>
              <div className="product-buy">
                <strong>{product.price}</strong>
                <button className="text-button">
                  Add to bag <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <button className="outline-button" onClick={() => scrollTo("story")}>
        Shop all coffee <ArrowRight size={14} />
      </button>
    </section>
  );
}
