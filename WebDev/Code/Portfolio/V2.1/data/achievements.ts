export interface CertificationLink {
  label: string;
  href: string;
}

export interface AchievementSlide {
  type: "certification" | "list" | "tech";
  image?: string;
  title: string;
  subtitle: string;
  certLink?: string;
  certLinks?: CertificationLink[];
  points?: string[];
  techText?: string;
}
