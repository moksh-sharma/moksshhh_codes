import type { AchievementSlide } from "./achievements";

export const achievementsSlides: AchievementSlide[] = [
  {
    type: "certification",
    image: "/assets/images/deloitte.webp",
    title: "Delottie",
    subtitle: "Data Analytics - June 2025",
    points: [
      "Completed a Deloitte job simulation involving data analysis and forensic technology.",
      "Created a data dashboard using Tableau.",
      "Used Excel to classify data and draw business conclusions.",
    ],
    certLink:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_5nNToHjpNFu4gLx4T_1751186944085_completion_certificate.pdf",
  },
  {
    type: "list",
    image: "/assets/images/kira.webp",
    title: "Certifications",
    subtitle: "(click to verify)",
    certLinks: [
      { label: "Google Data Analytics", href: "https://coursera.org/verify/professional-cert/NCXN3SKF19LJ" },
      { label: "Project Planning (Google)", href: "https://coursera.org/verify/OV3IEFHGDWCB" },
      { label: "Data Visualization", href: "https://www.coursera.org/account/accomplishments/verify/CTAM5EKCBS76" },
      { label: "Data Mining", href: "https://www.coursera.org/account/accomplishments/verify/T69IG1Q4OM1A" },
      { label: "Operating Systems", href: "https://www.coursera.org/account/accomplishments/verify/U12YH3ZEW4E6" },
      { label: "Python Data Structures", href: "https://coursera.org/share/d303a95bc63d096fa8ae4488c4d0794f" },
      { label: "Intro to Mordern Database Systems", href: "https://learn.saylor.org/admin/tool/certificate/index.php?code=9976638648MS" },
      { label: "Generative AI", href: "https://www.linkedin.com/learning/certificates/886dd6143e4081c6226d08c6e7d46c46126bc544dc78db140a2429d6564bea9b" },
    ],
  },
  {
    type: "tech",
    image: "/assets/images/Srihari.webp",
    title: "Tech Stack",
    subtitle: "(key skills)",
    techText:
      "Python, C++, Java, Object oriented Programming, HTML, CSS, JavaScript, React Js, SQL, Flask, FastAPI, User experience design, Data analysis, MS Excel, Agile methodology, Communication and presentation skills",
  },
];
