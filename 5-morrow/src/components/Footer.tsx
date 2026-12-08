interface FooterProps {
  scrollTo: (name: string) => void;
  setShowSubscribe: (name: boolean) => void;
}

export default function Footer({ scrollTo, setShowSubscribe }: FooterProps) {
  return (
    <footer className="site-footer">
      <img
        src="/logo.svg"
        alt="Morrow"
        onClick={() => scrollTo("top")}
        className="size-24"
      />

      <p>Good coffee, for the everyday and the just-because.</p>
      <div>
        <p className="eyebrow">Explore</p>
        <button onClick={() => scrollTo("shop")}>Shop coffee</button>
        <button onClick={() => scrollTo("story")}>Our story</button>
      </div>
      <div>
        <p className="eyebrow">Say hello</p>
        <button onClick={() => setShowSubscribe(true)}>Newsletter</button>
        <button onClick={() => scrollTo("visit")}>Visit us</button>
      </div>
    </footer>
  );
}
