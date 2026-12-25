export default function CTA({ title, text, email }) {
  return (
    <section id="contact" className="cta container">
      <p className="kicker">Prêt pour le prochain sprint ?</p>
      <h2>{title}</h2>
      <p>{text}</p>
      <a className="btn" href={`mailto:${email}`}>Rejoindre la formation</a>
    </section>
  );
}
