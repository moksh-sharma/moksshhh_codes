import "./styles/Career.css";
import { experienceEntries } from "../data/experience";

const Experience = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          Experience
        </h2>
        <p className="experience-intro">
          Internships and roles where I&apos;ve built products and grown as a
          developer.
        </p>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experienceEntries.map((entry) => (
            <div className="career-info-box" key={entry.company}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{entry.company}</h4>
                  <h5>{entry.period}</h5>
                </div>
              </div>
              <div className="experience-points">
                {entry.points.map((point) => (
                  <p key={point.slice(0, 40)}>{point}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
