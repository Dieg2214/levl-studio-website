import Reveal from "./Reveal";

// ─────────────────────────────────────────────────────────────
//  Clients — marques accompagnées.
//  Pour ajouter / modifier un client : édite simplement le tableau ci-dessous.
// ─────────────────────────────────────────────────────────────
const CLIENTS = [
  { name: "SLAY LAB", field: "Mode & lifestyle" },
  { name: "BLOK", field: "Lunetterie" },
  { name: "OIOM", field: "Beauté & skincare" },
  { name: "Club Mexie", field: "Food & beverage" },
];

export default function Clients() {
  return (
    <section className="section clients" id="clients">
      <div className="container">
        <div className="section-head">
          <span className="section-num">03</span>
          <h2 className="section-title">
            Clients<span className="grad">.</span>
          </h2>
        </div>

        <Reveal as="p" className="clients__lead">
          Des marques qui ont fait le choix d&apos;une direction visuelle
          singulière, pensée et produite sur-mesure.
        </Reveal>

        <div className="clients__grid">
          {CLIENTS.map((client, i) => (
            <Reveal
              as="article"
              className="client"
              key={client.name}
              delay={i * 80}
            >
              <span className="client__name">{client.name}</span>
              <span className="client__field label">{client.field}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
