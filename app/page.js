import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { getGalleryData, TOPICS } from "@/lib/projects";

// ─────────────────────────────────────────────────────────────
//  Page d'accueil — assemble toutes les sections du site.
//  C'est un Server Component : il lit les visuels du dossier
//  /public/portfolio au moment du build et les passe à la galerie.
// ─────────────────────────────────────────────────────────────
export default function Home() {
  const items = getGalleryData();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Gallery items={items} topics={TOPICS} />
        <About />
        <Contact />
      </main>
    </>
  );
}
