export type CertLink = { label: string; href: string };

export type AchievementSlide =
  | {
      kind: "deloitte";
      title: "Delottie";
      subtitle: "Data Analytics - June 2025";
      points: string[];
    }
  | {
      kind: "certs";
      title: "Certifications";
      subtitle: "(click to verify)";
      certLinks: CertLink[];
    }
  | {
      kind: "tech";
      title: "Tech Stack";
      subtitle: "(key skills)";
      techText: string;
    };

export const achievementsSlides: AchievementSlide[] = [
  {
    kind: "deloitte",
    title: "Delottie",
    subtitle: "Data Analytics - June 2025",
    points: [
      "Completed a Deloitte job simulation involving data analysis and forensic technology.",
      "Created a data dashboard using Tableau.",
      "Used Excel to classify data and draw business conclusions.",
    ],
  },
  {
    kind: "certs",
    title: "Certifications",
    subtitle: "(click to verify)",
    certLinks: [
      { label: "Google Data Analytics", href: "#" },
      { label: "Project Planning (Google)", href: "#" },
      { label: "Data Visualization", href: "#" },
      { label: "Data Mining", href: "#" },
      { label: "Operating Systems", href: "#" },
      { label: "Python Data Structures", href: "#" },
      { label: "Intro to Mordern Database Systems", href: "#" },
      { label: "Generative AI", href: "#" },
    ],
  },
  {
    kind: "tech",
    title: "Tech Stack",
    subtitle: "(key skills)",
    techText:
      "Python, C++, Java, Object oriented Programming, HTML, CSS, JavaScript, React Js, SQL, Flask, FastAPI, User experience design, Data analysis, MS Excel, Agile methodology, Communication and presentation skills",
  },
];
