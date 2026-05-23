export interface ExperienceItem {
  company: string;
  period: string;
  /** Start date for sorting (YYYY-MM-DD) */
  startDate: string;
  /** End date for sorting (YYYY-MM-DD), most recent first */
  endDate: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Cache Digitech Pvt. Ltd.",
    period: "Jan 2026 – Present",
    startDate: "2026-01-01",
    endDate: "9999-12-31",
    points: [
      "Analyzing business data, building reports, and improving workflows to help teams make smarter and more efficient decisions.",
    ],
  },
  {
    company: "Easy Data Analytics",
    period: "1 June 2025 - 31 July 2025",
    startDate: "2025-06-01",
    endDate: "2025-07-31",
    points: [
      "Developed a universal binary classifier model enabling users to create custom models for diverse business use cases, under the mentorship of a senior data scientist.",
      "Demonstrated punctuality, dedication, and efficiency while actively contributing valuable insights during sessions and completing all assigned tasks to a high standard.",
    ],
  },
  {
    company: "Sooprs Technologies",
    period: "1 July 2025 - 31 July 2025",
    startDate: "2025-07-01",
    endDate: "2025-07-31",
    points: [
      "Contributed to the Frontend Development team by implementing UI/UX designs, developing landing pages, enhancing website responsiveness, and optimizing code performance.",
      "Displayed a positive attitude, eagerness to learn, and the ability to collaborate effectively in a team-oriented environment.",
      "Maintained professionalism and dedication throughout the internship, making valuable contributions to project outcomes.",
    ],
  },
  {
    company: "Binary Global Limited",
    period: "20 May 2024 – 19 July 2024",
    startDate: "2024-05-20",
    endDate: "2024-07-19",
    points: [
      "Developed and maintained IoT applications using Python, Java and frameworks like Spring and Django.",
      "Collaborate with cross-functional teams to implement efficient algorithms and data structures.",
      "Conduct code reviews and testing to ensure code quality and application security, significantly improving overall project outcomes.",
    ],
  },
];
