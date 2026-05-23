export interface WorkItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  linkLabel: string;
  color: string;
  align: "left" | "right";
  /** Accent line color (pink/purple theme) */
  lineColor: string;
  /** Use text-black on tooltip for light accent (e.g. yellow) */
  tooltipTextBlack?: boolean;
}

export const works: WorkItem[] = [
  {
    id: "file-analyzer",
    title: "File Analyzer",
    subtitle: "(EMS)",
    description:
      "This project is a File Analyzer application that processes and analyzes various file types including PDFs, images, Word documents, and Excel files. It extracts text and metadata, performs content analysis, and generates comprehensive reports.",
    tags: ["HTML", "CSS", "JavaScript", "Flask", "Python"],
    image: "/assets/images/dataanalyzer.webp",
    link: "https://github.com/moksh-sharma/FileAnalyzer",
    linkLabel: "Github",
    color: "#a855f7",
    align: "right",
    lineColor: "#a855f7",
  },
  {
    id: "college-recommendation",
    title: "College Recommendation System",
    subtitle: "(College Selection Platform)",
    description:
      "An intelligent college recommendation system that helps students discover top engineering colleges based on key preferences. Combines clean UI with smart logic to display college info, JEE cutoffs, and more — all in interactive popups.",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    image: "/assets/images/ProCodrr.webp",
    link: "https://collegerecommenderapp.netlify.app/",
    linkLabel: "Live Demo",
    color: "#ec4899",
    align: "left",
    lineColor: "#ec4899",
  },
  {
    id: "ems",
    title: "Employee Management System",
    subtitle: "(EMS)",
    description:
      "A robust Employee Management System that simplifies tracking, organizing, and managing employee data and performance. Includes modules for attendance, payroll, roles, and performance evaluation in a streamlined dashboard.",
    tags: ["JAVA"],
    image: "/assets/images/eazygrad.webp",
    link: "https://github.com/moksh-sharma/EMS",
    linkLabel: "Github",
    color: "#c084fc",
    align: "right",
    lineColor: "#a855f7",
  },
  {
    id: "app-dev-landing",
    title: "App Development Landing Page",
    subtitle: "(Bringing Ideas to Life with Custom App Solutions)",
    description:
      "From concept to deployment, I design and develop high-performing mobile and web apps tailored to your business needs. With a user-first approach, responsive design, and clean code, I ensure your app stands out in today's competitive digital landscape.",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    image: "/assets/images/appdev.webp",
    link: "https://github.com/moksh-sharma/AppDevLandingPage",
    linkLabel: "Github",
    color: "#ec4899",
    align: "left",
    lineColor: "#ec4899",
  },
  {
    id: "ecommerce",
    title: "Ecommerce Website",
    subtitle: "(E-commerce Experiences)",
    description:
      "Displays to smooth checkout flows and responsive design, my solutions help businesses sell smarter and grow faster. Check out my portfolio to see how I bring online stores to life.",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    image: "/assets/images/ecomdev.webp",
    link: "https://github.com/moksh-sharma/EComLandingPage",
    linkLabel: "Github",
    color: "#d946ef",
    align: "right",
    lineColor: "#a855f7",
  },
  {
    id: "ice-cream",
    title: "Ice-Cream Shop",
    subtitle: "Interactive Shopping Site",
    description: "Highly interactive Ice-Cream shopping site",
    tags: ["React.JS", "HTML", "CSS", "JavaScript", "Figma"],
    image: "/assets/images/harigurus.webp",
    link: "https://github.com/moksh-sharma/Ice-Cream",
    linkLabel: "Github",
    color: "#f472b6",
    align: "left",
    lineColor: "#ec4899",
  },
  {
    id: "sustainable-living",
    title: "Sustainable-Living-Guide",
    subtitle: "Eco-Friendly Guide",
    description:
      "A practical guide promoting eco-friendly habits and sustainable lifestyle choices for a greener future. Covers tips on energy conservation, waste reduction, ethical consumption, and sustainable living practices.",
    tags: ["React.JS", "HTML", "CSS", "JavaScript", "Figma"],
    image: "/assets/images/web-dev-english.webp",
    link: "https://github.com/moksh-sharma/Sustainable-Living-Guide",
    linkLabel: "Github",
    color: "#a855f7",
    align: "right",
    lineColor: "#a855f7",
  },
  {
    id: "netflix-clone",
    title: "Netflix Clone",
    subtitle: "(Streaming Service)",
    description:
      "A fully responsive streaming platform clone inspired by Netflix, offering a sleek UI and dynamic content display. Features include user authentication, movie previews, and categorized content browsing for a seamless experience.",
    tags: ["React.JS", "HTML", "JavaScript", "Figma"],
    image: "/assets/images/pioneer-digital.webp",
    link: "https://github.com/moksh-sharma/Netflix",
    linkLabel: "Github",
    color: "#d946ef",
    align: "left",
    lineColor: "#a855f7",
  },
];
