import Header from "./components/header";
import Hero from "./components/hero";
import Program from "./components/Program";
import Project from "./components/Project";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Program />
        <Project />
        <CTA
          title="Construisez votre première page React."
          text="Un brief, cinq jours, un projet livré."
          email="contact@najmdigital.ma"
        />
      </main>
      <Footer />
    </>
  );
}