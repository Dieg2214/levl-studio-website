import Reveal from "./Reveal";

// ─────────────────────────────────────────────────────────────
//  Contact — dernière section : appel à l'action + liens.
//  Pour changer l'email ou les réseaux : édite les constantes ci-dessous.
// ─────────────────────────────────────────────────────────────
const EMAIL = "hello@levl-studio.com";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/levl.studio/?hl=fr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/diegoravet/" },
];

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="section-num">03</span>
          <h2 className="section-title">
            Contact<span className="grad">.</span>
          </h2>
        </div>

        <div className="contact__grid">
          <Reveal className="contact__lead-wrap">
            <p className="contact__lead">
              Un projet en tête&nbsp;? Une marque à faire passer au niveau
              supérieur&nbsp;?
            </p>
            <p className="contact__text">
              Parlons-en. Nous répondons à chaque message personnellement, et
              on définit ensemble la direction qui colle à votre univers.
            </p>

            <a href={`mailto:${EMAIL}`} className="btn btn--primary contact__btn">
              {EMAIL}
            </a>
          </Reveal>

          <Reveal className="contact__side" delay={120}>
            <span className="label contact__side-label">Réseaux</span>
            <ul className="contact__socials">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="contact__social"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{s.label}</span>
                    <span className="contact__social-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <span className="label contact__side-label contact__side-label--loc">
              Basé dans les Landes — France
            </span>
          </Reveal>
        </div>

        <footer className="contact__footer">
          <span className="contact__copy">
            © {new Date().getFullYear()} LEVL Studio
          </span>
          <span className="contact__sign label">
            We craft what doesn&apos;t exist yet.
          </span>
        </footer>
      </div>
    </section>
  );
}
