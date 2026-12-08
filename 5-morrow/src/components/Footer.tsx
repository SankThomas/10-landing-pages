interface FooterProps {
  scrollTo: (name: string) => void;
  setShowSubscribe: (name: boolean) => void;
}

export default function Footer({ scrollTo, setShowSubscribe }: FooterProps) {
  return (
    <footer className="site-footer">
      <div>
        <img
          src="/logo.svg"
          alt="Morrow"
          onClick={() => scrollTo("top")}
          className="size-24"
        />

        <p>Good coffee, for the everyday and the just-because.</p>
        <p>hello@morrow.example</p>
      </div>

      <div>
        <p className="eyebrow">Coffee</p>
        <ul className="text-ink/70 space-y-2">
        	<li>Shop all</li>
        	<li>Subscriptions</li>
        	<li>Brew guides</li>
        	<li>Wholesale</li>
        </ul>
      </div>

      <div>
        <p className="eyebrow">People</p>
        <ul className="text-ink/70 space-y-2">
        	<li>Our story</li>
        	<li>Our sourcing</li>
        	<li>The roastery</li>
        	<li>Visit the cafe</li>
        </ul>
      </div>

      <div>
        <p className="eyebrow">The useful bit</p>
        <ul className="text-ink/70 space-y-2">
        	<li>Delivery & returns</li>
        	<li>Manage subscription</li>
        	<li>Contact</li>
        	<li>Instagram</li>
        </ul>
      </div>
    </footer>
  );
}
