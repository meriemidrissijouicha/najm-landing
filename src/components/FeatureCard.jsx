export default function FeatureCard({ number, title, description }) {
  return (
    <article className="card">
      <span className="number">{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}