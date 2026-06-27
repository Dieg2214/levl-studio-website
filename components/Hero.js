"use client";

import { useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
//  Hero — première vue plein écran.
//  Titre signature + léger effet parallaxe sur le halo.
// ─────────────────────────────────────────────────────────────
export default function Hero() {
  const haloRef = useRef(null);

  useEffect(() => {
    const halo = haloRef.current;
    if (!halo) return;

    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      halo.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero__halo" ref={haloRef} aria-hidden="true" />

      <div className="container hero__inner">
        <p className="label hero__eyebrow">
          <span className="label-accent">AI Creative Producer</span>. Studio
        </p>

        <h1 className="hero__title">
          We craft what
          <br />
          doesn&apos;t exist <span className="grad">yet.</span>
        </h1>

        <p className="hero__lead">
          Direction artistique et production d&apos;images &amp; vidéos par
          intelligence artificielle. De l&apos;idée à la livraison finale, pour
          les marques qui veulent une signature visuelle unique.
        </p>

        <div className="hero__actions">
          <a href="#work" className="btn btn--primary">
            Voir le portfolio
          </a>
          <a href="#contact" className="btn btn--ghost">
            Travailler ensemble
          </a>
        </div>
      </div>

      <a href="#work" className="hero__scroll" aria-label="Défiler">
        <span className="hero__scroll-line" />
        <span className="label">Scroll</span>
      </a>
    </section>
  );
}
