import React from "react";

export default function Step({ number, title, copy }) {
  return (
    <article className="step">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}
