export type Technology = {
  id: "ai-ml" | "robotics" | "software" | "web" | "3d-printing";
  title: string;
  short: string;
  description: string;
  /** What we build in this area. */
  builds: string[];
  comingSoon?: boolean;
};

/**
 * The four technology areas of NextGen FNT Tech (as on the Fikron Group banner),
 * plus 3D printing & prototyping, which is coming soon.
 */
export const technologies: Technology[] = [
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    short: "AI & ML",
    description: "Smart systems that learn from data to recognise patterns, make predictions and automate decisions.",
    builds: ["Machine learning models for your data", "Prediction and data analysis tools", "Chatbots and intelligent assistants"],
  },
  {
    id: "robotics",
    title: "Robotics & Automation",
    short: "Robotics",
    description: "Robots and control systems that sense, move and take repetitive work off people's hands.",
    builds: ["Custom robots and controllers", "Sensors and embedded systems", "Process automation"],
  },
  {
    id: "software",
    title: "Software Development",
    short: "Software",
    description: "Reliable, maintainable software that turns ideas into tools people use every day.",
    builds: ["Desktop and backend applications", "APIs and integrations", "Business and management systems"],
  },
  {
    id: "web",
    title: "Web Development",
    short: "Web",
    description: "Fast, accessible websites and web applications built with modern technology.",
    builds: ["Company websites and landing pages", "Web applications and dashboards", "Interactive 3D web experiences"],
  },
  {
    id: "3d-printing",
    title: "3D Printing & Prototyping",
    short: "3D Printing",
    description: "Turning designs into physical prototypes and parts, quickly and accurately.",
    builds: ["Rapid prototyping", "3D modelling for print", "Custom parts and enclosures"],
    comingSoon: true,
  },
];

/** The four areas we work in today. */
export const activeTechnologies = technologies.filter((t) => !t.comingSoon);
/** Areas that are on the way. */
export const upcomingTechnologies = technologies.filter((t) => t.comingSoon);
