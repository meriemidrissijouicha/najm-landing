export default function Header() {
  return (
    <header className="header container">
      <a href="#" className="brand">
        <span className="logo">N.</span>
        <span>
          <strong>NAJM / Sprint Hub</strong>
          <small>Formation web · G1 & G2</small>
        </span>
      </a>
      <nav className="nav">
        <a href="#programme">Programme</a>
        <a href="#projet">Projet</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href="#contact" className="btn">Rejoindre</a>
    </header>
  );
}