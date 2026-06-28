"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

// ─────────────────────────────────────────────────────────────
//  Gallery — galerie filtrable par TOPIC.
//  Reçoit la liste des médias (scannés depuis /public/portfolio)
//  et les TOPICS depuis lib/projects.js via la page (Server Component).
// ─────────────────────────────────────────────────────────────
export default function Gallery({ items = [], topics = [] }) {
  const [active, setActive] = useState("Tout");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Liste des filtres : "Tout" + uniquement les topics qui ont du contenu.
  const filters = useMemo(() => {
    const withContent = topics.filter((t) =>
      items.some((it) => it.topic === t.name)
    );
    return ["Tout", ...withContent.map((t) => t.name)];
  }, [items, topics]);

  // Médias affichés selon le filtre actif.
  const visible = useMemo(() => {
    if (active === "Tout") return items;
    return items.filter((it) => it.topic === active);
  }, [items, active]);

  const closeLightbox = () => setLightboxIndex(null);
  const showPrev = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
  const showNext = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % visible.length));

  // Gestion clavier + scroll bloqué quand la lightbox est ouverte.
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, visible.length]);

  const current = lightboxIndex !== null ? visible[lightboxIndex] : null;

  return (
    <section className="section gallery" id="work">
      <div className="container">
        <div className="section-head">
          <span className="section-num">01</span>
          <h2 className="section-title">
            Portfolio<span className="grad">.</span>
          </h2>
        </div>

        {/* Filtres par topic */}
        <div className="gallery__filters" role="tablist" aria-label="Filtrer par catégorie">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active === f}
              className={`chip ${active === f ? "is-active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grille de médias */}
        {visible.length > 0 ? (
          <div className="gallery__grid">
            {visible.map((item, i) => {
              const showDivider =
                active === "Tout" &&
                (i === 0 || item.topic !== visible[i - 1].topic);
              const figure = (
              <figure
                className={`card ${item.kind === "video" ? "card--video" : ""}`}
                key={`${item.src}-${i}`}
                onClick={() => setLightboxIndex(i)}
                role="button"
                tabIndex={0}
                aria-label={`Agrandir ${item.topic}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(i);
                  }
                }}
              >
                {item.kind === "video" ? (
                  <>
                    <video
                      src={item.src}
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="metadata"
                      className="card__media"
                    />
                    {/* Badge toujours visible : indique clairement une vidéo */}
                    <span className="card__badge" aria-hidden="true">
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="currentColor"
                      >
                        <path d="M1 0.6v8.8L9 5z" />
                      </svg>
                      Vidéo
                    </span>
                  </>
                ) : (
                  <Image
                    src={item.src}
                    alt={`${item.topic} — LEVL Studio`}
                    fill
                    sizes="(max-width: 540px) 100vw, (max-width: 880px) 50vw, 33vw"
                    className="card__media"
                  />
                )}
                <figcaption className="card__meta">
                  <span className="label">{item.topic}</span>
                  {item.kind === "video" && (
                    <span className="card__tag">Vidéo</span>
                  )}
                </figcaption>
              </figure>
              );
              if (showDivider) {
                return (
                  <>
                    <div
                      className="gallery__topic-divider"
                      key={`divider-${item.topic}-${i}`}
                    >
                      {item.topic}
                    </div>
                    {figure}
                  </>
                );
              }
              return figure;
            })}
          </div>
        ) : (
          // État vide : aucun visuel encore déposé pour ce topic.
          <div className="gallery__empty">
            <p className="label">Aucun visuel pour le moment</p>
            <p>
              Dépose tes images &amp; reels dans le dossier correspondant pour
              les voir apparaître ici.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox / Lecteur plein écran */}
      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse"
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label="Fermer"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
          >
            ×
          </button>

          {visible.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              aria-label="Précédent"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
            >
              ‹
            </button>
          )}

          <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
            {current.kind === "video" ? (
              <video
                key={current.src}
                src={current.src}
                controls
                autoPlay
                loop
                playsInline
                className="lightbox__media"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={current.src}
                alt={`${current.topic} — LEVL Studio`}
                className="lightbox__media"
              />
            )}
            <div className="lightbox__caption">
              <span className="label">{current.topic}</span>
              {visible.length > 1 && (
                <span className="lightbox__counter">
                  {lightboxIndex + 1} / {visible.length}
                </span>
              )}
            </div>
          </div>

          {visible.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              aria-label="Suivant"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
            >
              ›
            </button>
          )}
        </div>
      )}
    </section>
  );
}
