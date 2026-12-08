import Arc from "./components/Arc";
import CTA from "./components/CTA";
import FAQs from "./components/FAQs";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Modes from "./components/Modes";
import Statement from "./components/Statement";
import Stats from "./components/Stats";
import Traffic from "./components/Traffic";
import Voltaic from "./components/Voltaic";

export default function App() {
  return (
    <main>
      <Header />
      <Hero />
      <Stats />
      <Voltaic />
      <Features />
      <Modes />
      <Arc />
      <Statement />
      <Traffic />
      <FAQs />
      <CTA />
      <Footer />
    </main>
  );
}
