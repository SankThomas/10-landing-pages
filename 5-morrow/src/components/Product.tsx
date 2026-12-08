import {  ArrowUpRight } from "lucide-react";
import { products } from "../data";

interface ProductProps {
  scrollTo: (name: string) => void;
}

export default function Product({ scrollTo }: ProductProps) {
  return (
    <section id="shop" className="section section-light product-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Fresh from the roastery</p>
          <h2>Your next favorite cup.</h2>
        </div>
        <p className="heading-note">
          From an easygoing house blend to something a little unexpected. Whole bean or ground your way.
        </p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.name}>
            <div className="product-image image-frame">
              <img src={product.image} alt={`${product.name} coffee bag`} className="w-full" />
            </div>
            <div className="product-meta">
              <p className="eyebrow">{product.location} &middot; {product.price} &middot; { product.weight}</p>
              <h3 className="text-3xl lg:text-4xl">{product.name}</h3>
              <ul className="flex items-center justify-start gap-2 mt-4 text-ink/75">
                {product.ingredients.map((ing, index) => (
                  <li key={index}>{ing}</li>
                ))}
              </ul>
              <p className="text-base lg:text-lg">{product.description}</p>
            </div>
          </article>
        ))}
      </div>
      <button className="outline-button" onClick={() => scrollTo("story")}>
        Shop all coffee <ArrowUpRight size={16} />
      </button>
    </section>
  );
}
