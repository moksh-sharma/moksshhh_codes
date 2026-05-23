import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { getLenis } from "../lib/lenis";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    const links = document.querySelectorAll(".header ul a");
    const onClick = (e: Event) => {
      if (window.innerWidth <= 1024) return;
      e.preventDefault();
      const el = e.currentTarget as HTMLAnchorElement;
      const section = el.getAttribute("data-href");
      if (!section) return;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(section, { duration: 1.1 });
      } else {
        document.querySelector(section)?.scrollIntoView({ behavior: "smooth" });
      }
    };

    links.forEach((elem) => {
      elem.addEventListener("click", onClick);
    });

    const onResize = () => {
      getLenis()?.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);
    return () => {
      links.forEach((elem) => {
        elem.removeEventListener("click", onClick);
      });
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          MS
        </a>
        <a
          href="mailto:moksh@example.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          moksh@example.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#experience" href="#experience">
              <HoverLinks text="EXPERIENCE" />
            </a>
          </li>
          <li>
            <a data-href="#roles" href="#roles">
              <HoverLinks text="ROLES" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#achievements" href="#achievements">
              <HoverLinks text="ACHIEVEMENTS" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
