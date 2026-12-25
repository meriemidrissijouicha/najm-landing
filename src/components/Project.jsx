import SectionTitle from "./SectionTitle";

export default function Project() {
  return (
    <section id="projet" className="project">
      <div className="container project-grid">
        <div>
          <SectionTitle
            light
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            text="Composez une page responsive à partir de composants réutilisables."
          />
          <ul className="points">
            <li>✓ Vite + React</li>
            <li>✓ JSX & props</li>
            <li>✓ CSS responsive</li>
            <li>✓ Livraison GitHub</li>
          </ul>
        </div>
        <pre className="code-card"><code>{`<Header />
<main>
  <Hero />
  <Program />
  <Project />
  <CTA />
</main>
<Footer />`}</code></pre>
      </div>
    </section>
  );
}
