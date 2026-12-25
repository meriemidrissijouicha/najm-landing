export default function Hero() {
  return (
    <section className="hero container">
      <div>
        <p className="kicker">FORMATION WEB · 2026–2027</p>
        <h1>Une semaine.<br />Un sprint. Un projet.</h1>
        <p>Apprenez en construisant. Chaque semaine, un nouveau défi pour passer du JavaScript à une application React complète.</p>
        <div className="actions">
          <a href="#programme" className="btn">Découvrir le programme</a>
          <a href="#projet" className="btn btn-light">Voir le projet React</a>
        </div>
        <p className="next">Prochain sprint : React Fundamentals · 21 décembre 2026</p>
      </div>
      <div className="stats-card">
        <p>LE PROGRAMME EN CHIFFRES · G1 & G2</p>
        <div className="stats">
          <p><strong>7</strong> sprints</p>
          <p><strong>5</strong> jours / sprint</p>
          <p><strong>2</strong> groupes</p>
        </div>
        <p>Projet du sprint 02 · Landing page React</p>
      </div>
    </section>
  );
}