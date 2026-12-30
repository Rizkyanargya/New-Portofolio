export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    items: ["Node.js", "Express.js", "REST API"],
  },
  {
    id: "database",
    title: "Database",
    items: ["MySQL", "MongoDB"],
  },
  {
    id: "tools",
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code"],
  },
];

export const currentlyLearning = [
  "TypeScript",
  "Next.js / React Router v8",
  "GSAP & Creative Motion",
  "System Design Basics",
];