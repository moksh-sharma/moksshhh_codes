import { useState } from "react";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import "./styles/Achievements.css";
import { achievementsSlides } from "../data/achievementsSlides";

const Achievements = () => {
  const [index, setIndex] = useState(0);
  const slide = achievementsSlides[index];
  const len = achievementsSlides.length;

  return (
    <div className="achievements-section section-container" id="achievements">
      <h2 className="achievements-heading">Achievements</h2>
      <p className="achievements-intro">
        Certifications, skills, and credentials I&apos;ve earned along the way.
      </p>

      <div className="achievements-carousel">
        <button
          type="button"
          className="achievements-nav"
          aria-label="Previous slide"
          onClick={() => setIndex((i) => (i - 1 + len) % len)}
          data-cursor="disable"
        >
          <MdArrowBack />
        </button>

        <div className="achievements-slide">
          <h3 className="achievements-slide-title">{slide.title}</h3>
          <p className="achievements-slide-sub">{slide.subtitle}</p>

          {slide.kind === "deloitte" && (
            <ul className="achievements-bullets">
              {slide.points.map((p) => (
                <li key={p.slice(0, 32)}>{p}</li>
              ))}
            </ul>
          )}

          {slide.kind === "certs" && (
            <>
              <ul className="achievements-certs">
                {slide.certLinks.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} target="_blank" rel="noreferrer">
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a className="achievements-cert-btn" href="#">
                View certificate
              </a>
            </>
          )}

          {slide.kind === "tech" && (
            <p className="achievements-tech">{slide.techText}</p>
          )}
        </div>

        <button
          type="button"
          className="achievements-nav"
          aria-label="Next slide"
          onClick={() => setIndex((i) => (i + 1) % len)}
          data-cursor="disable"
        >
          <MdArrowForward />
        </button>
      </div>

      <div className="achievements-dots">
        {achievementsSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`achievements-dot ${i === index ? "active" : ""}`}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            data-cursor="disable"
          />
        ))}
      </div>
    </div>
  );
};

export default Achievements;
