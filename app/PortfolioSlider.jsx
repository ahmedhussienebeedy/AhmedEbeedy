"use client";

import { useState } from "react";

export default function PortfolioSlider({ title, description, slides, variant }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasSlides = slides.length > 0;
  const activeSlide = slides[activeIndex];

  function showSlide(index) {
    setActiveIndex((index + slides.length) % slides.length);
  }

  return (
    <section
      className={`portfolio-slider ${variant}`}
      aria-label={`${title} portfolio`}
    >
      <div className="portfolio-slider-heading">
        <div>
          <p className="portfolio-slider-kicker">Creative work</p>
          <h3>{title}</h3>
          <p className="portfolio-slider-description">{description}</p>
        </div>
        {hasSlides && (
          <span className="portfolio-slider-count" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
        )}
      </div>

      {hasSlides ? (
        <>
          <div className="portfolio-slide">
            {activeSlide.embedUrl ? (
              <iframe
                key={activeSlide.embedUrl}
                className="portfolio-slide-frame"
                src={activeSlide.embedUrl}
                title={`${title} — ${activeSlide.label}`}
                loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <a
                className={`design-slide-art design-slide-art-${activeIndex + 1}`}
                href={activeSlide.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${activeSlide.label} on Behance`}
              >
                <span className="design-art-kicker">BEHANCE · GRAPHIC DESIGN</span>
                <span className="design-art-title">{activeSlide.label}</span>
                <span className="design-art-mark" aria-hidden="true">
                  {activeIndex === 2 ? "BOOK\nNOW" : "AESTHETIC"}
                </span>
              </a>
            )}
            <a
              className="portfolio-slide-open"
              href={activeSlide.href}
              target="_blank"
              rel="noreferrer"
            >
              {activeSlide.openLabel ||
                (activeSlide.embedUrl ? "Open in Google Drive" : "View project")}{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="portfolio-slider-controls">
            <p className="portfolio-slide-label">{activeSlide.label}</p>
            <div className="portfolio-slider-buttons">
              <button
                type="button"
                onClick={() => showSlide(activeIndex - 1)}
                aria-label={`Previous ${title.toLowerCase()} project`}
              >
                ←
              </button>
              <div className="portfolio-slider-dots" aria-label="Choose a project">
                {slides.map((slide, index) => (
                  <button
                    type="button"
                    key={slide.href}
                    className={index === activeIndex ? "active" : ""}
                    onClick={() => showSlide(index)}
                    aria-label={`Show ${slide.label}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => showSlide(activeIndex + 1)}
                aria-label={`Next ${title.toLowerCase()} project`}
              >
                →
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="portfolio-slider-empty">
          <span aria-hidden="true">✳</span>
          <p>Design projects will appear here.</p>
          <small>Send me the links and I&apos;ll add them to this slider.</small>
        </div>
      )}
    </section>
  );
}
