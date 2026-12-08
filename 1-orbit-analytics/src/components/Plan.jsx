import { Check } from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function Plan({ name, price, copy, features, featured }) {
  return (
    <article className={`plan ${featured ? "featured" : ""}`}>
      <div className="plan-top">
        <div>
          <div className="section-kicker">{name}</div>
          <strong>{price}</strong>
          {price.startsWith("$") && <small>/ month</small>}
        </div>
        {featured && <span className="popular">Most popular</span>}
      </div>
      <p>{copy}</p>
      <ul>
        {features.map((feature) => (
          <li key={feature}>
            <Check size={14} />
            {feature}
          </li>
        ))}
      </ul>
      <button
        className={`button ${featured ? "button-primary" : "button-outline"}`}
      >
        {featured
          ? "Choose Growth"
          : name === "Scale"
            ? "Talk to our team"
            : "Start for free"}{" "}
        <ArrowRight size={14} />
      </button>
    </article>
  );
}
