import { useState } from "react";
import "./styles/Work.css";
import { works } from "../data/works";

const Work = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Latest <span>Works</span>
        </h2>
        <p className="works-intro">
          A selection of projects spanning data tools, web apps, and full-stack
          development. Click a project to see details.
        </p>

        <ul className="works-list">
          {works.map((project, index) => {
            const isOpen = openIndex === index;
            return (
              <li className="works-card" key={project.title}>
                <button
                  type="button"
                  className={`works-card-header ${isOpen ? "works-card-open" : ""}`}
                  onClick={() =>
                    setOpenIndex((i) => (i === index ? null : index))
                  }
                  aria-expanded={isOpen}
                  data-cursor="disable"
                >
                  <span className="works-card-num">0{index + 1}</span>
                  <span className="works-card-titles">
                    <span className="works-card-title">{project.title}</span>
                    <span className="works-card-sub">{project.subtitle}</span>
                  </span>
                  <span className="works-card-hint">Click to view details</span>
                </button>
                {isOpen && (
                  <div className="works-card-body">
                    <p className="works-card-desc">{project.description}</p>
                    <div className="works-card-tags">
                      {project.tags.map((tag) => (
                        <span className="works-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      className="works-card-link"
                      href={project.linkHref}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="disable"
                    >
                      {project.linkLabel}
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Work;
