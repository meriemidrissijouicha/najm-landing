export default function SectionTitle({ kicker, title, text, light }) {
  return (
    <div className={light ? "section-title light" : "section-title"}>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
