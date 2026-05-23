import { PropsWithChildren } from "react";
import Marquee from "react-fast-marquee";
import { TECH_STACK } from "../data/techStackList";
import Typewriter from "./Typewriter";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <img
              className="landing-profile-img"
              src="/images/moksh.jpg"
              alt="Moksh Sharma"
              width={160}
              height={160}
            />
            <div className="landing-intro-text">
              <h1>
                MOKSH
                <br />
                <span>SHARMA</span>
              </h1>
            </div>
          </div>
          <div className="landing-info landing-info-moksh">
            <h3 className="landing-typewriter-label">
              <Typewriter />
            </h3>
            <div className="landing-hero-actions">
              <a
                className="hero-resume-btn"
                href="/resume.pdf"
                download
                data-cursor="disable"
              >
                Download Resume
              </a>
              <a className="hero-scroll-link" href="#about" data-cursor="disable">
                Scroll to explore
              </a>
            </div>
          </div>
          <div className="landing-tech-marquee">
            <Marquee speed={40} gradient={false}>
              {TECH_STACK.map((tech) => (
                <span className="landing-tech-chip" key={tech}>
                  {tech}
                </span>
              ))}
            </Marquee>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
