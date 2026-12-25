export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer container">
      <strong>N. NAJM / Sprint Hub</strong>
      <p>© {year} NAJM — Formation web G1 & G2</p>
      <div className="links">
        <a href="#programme">Programme</a>
        <a href="#projet">Projet</a>
        <a href="#contact">Contact</a>
      </div>
    </footer>
  );
}
