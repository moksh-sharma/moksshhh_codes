import gsap from "gsap";

export function initialFX() {
  document.body.style.overflowY = "auto";
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  gsap.fromTo(
    ".landing-intro-text h1",
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-typewriter-label",
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.85, ease: "power2.out", delay: 0.45 }
  );

  gsap.fromTo(
    [".hero-resume-btn", ".hero-scroll-link", ".landing-profile-img"],
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      duration: 0.9,
      ease: "power2.out",
      y: 0,
      stagger: 0.08,
      delay: 0.5,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  gsap.fromTo(
    ".landing-tech-marquee",
    { opacity: 0 },
    { opacity: 0.88, duration: 1, delay: 0.6, ease: "power1.out" }
  );
}
