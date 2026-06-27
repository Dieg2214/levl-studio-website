import Reveal from "./Reveal";

// ─────────────────────────────────────────────────────────────
//  About — positionnement "AI Creative Producer" + méthode.
//  Présente la façon de travailler en 3 étapes simples.
// ─────────────────────────────────────────────────────────────
const STEPS = [
  {
    num: "01.",
    title: "Rapidité",
    text: "Des livrables en jours, pas en semaines. Pensés pour le rythme des campagnes et des sorties produits.",
  },
  {
    num: "02.",
    title: "Storytelling",
    text: "Chaque image et chaque vidéo raconte. Cadrage, lumière, intention, la technique au service d'une idée.",
  },
  {
    num: "03.",
    title: "Cohérence",
    text: "Identité visuelle tenue sur une série, une campagne, une marque entière. Pas une image isolée, un univers.",
  },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-head">
          <span className="section-num">02</span>
          <h2 className="section-title">
            Studio<span className="grad">.</span>
          </h2>
        </div>

        <div className="about__grid">
          <Reveal className="about__lead-wrap">
            <p className="about__lead">
              <span className="grad">AI Creative Producer.</span> Nous concevons
              et produisons des images &amp; vidéos par intelligence artificielle
              pour les marques qui veulent une identité visuelle qui sort du lot.
            </p>
            <p className="about__text">
              De la direction artistique à la livraison finale, nous pilotons
              chaque projet de bout en bout. Pas de templates, pas de banque
              d&apos;images, uniquement du sur-mesure, pensé pour votre univers.
            </p>
          </Reveal>

          <div className="about__steps">
            {STEPS.map((step, i) => (
              <Reveal as="article" className="step" key={step.num} delay={i * 90}>
                <span className="step__num">{step.num}</span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
