import { recipes } from "../data";

export default function Journal() {
  return (
    <section id="journal" className="section section-light recipes-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Make something lovely</p>
          <h2 className="lg:text-7xl">Good brewing isn’t a secret.</h2>
        </div>
        <p className="heading-note">
          A few simple recipes. A little practice. Your own very good cup.
        </p>
      </div>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <article className="recipe-card" key={recipe.title}>
            <div className="recipe-image image-frame">
              <img src={recipe.image} alt={recipe.title} className="w-full" />
            </div>
            <p className="eyebrow">{recipe.eyebrow}</p>
            <h3 className='text-3xl lg:text-4xl'>{recipe.title}</h3>
            <p className="text-base lg:text-lg">{recipe.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}