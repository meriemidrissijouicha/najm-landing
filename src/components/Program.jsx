import SectionTitle from "./SectionTitle";
import FeatureCard from "./FeatureCard";
import { program } from "../data/program";

export default function Program() {
  return (
    <section id="programme" className="program container">
      <SectionTitle
        kicker="Le programme"
        title="Apprendre, pratiquer, livrer."
        text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
      />
      <div className="cards">
        {program.map((item) => (
          <FeatureCard
            key={item.id}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
