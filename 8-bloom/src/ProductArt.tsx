import type { Product } from "./data";

export default function ProductArt({ kind }: { kind: Product["kind"] }) {
  return (
    <div className={`product-art art-${kind}`} aria-hidden="true">
      <span className="leaf leaf-one" />
      <span className="leaf leaf-two" />
      <div className="bottle">
        <span>
          {kind === "serum" ? "bloom" : kind === "cleanser" ? "fresh" : "daily"}
          <br />
          <small>{kind}</small>
        </span>
      </div>
      {kind === "moisturizer" && (
        <div className="jar">
          <span>bloom</span>
        </div>
      )}
    </div>
  );
}
