import { useState } from "react";
import Collection from "./components/Collection";
import Contact from "./components/Contact";
import DarkFeature from "./components/DarkFeature";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Journal from "./components/Journal";
import Materials from "./components/Materials";
import NewsletterModal from "./components/NewsletterModal";
import Spaces from "./components/Spaces";
import Studio from "./components/Studio";
import WorkingTogether from "./components/WorkingTogether";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState<string[]>([]);

  const toggleSaved = (name: string) => {
    setSaved((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  };

  const submitNewsletter = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <main>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <Collection saved={saved} toggleSaved={toggleSaved} />
      <Studio setNewsletterOpen={setNewsletterOpen} />
      <Features setNewsletterOpen={setNewsletterOpen} />
      <Materials />
      <Spaces />
      <WorkingTogether />
      <DarkFeature setNewsletterOpen={setNewsletterOpen} />
      <Journal />
      <Contact setNewsletterOpen={setNewsletterOpen} />
      <Footer />
      <NewsletterModal
        newsletterOpen={newsletterOpen}
        setNewsletterOpen={setNewsletterOpen}
        subscribed={subscribed}
        submitNewsletter={submitNewsletter}
        email={email}
        setEmail={setEmail}
      />
    </main>
  );
}
