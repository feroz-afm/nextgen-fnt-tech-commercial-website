export type Technology = {
  id: "ai-ml" | "computer-vision" | "robotics" | "3d-printing" | "software" | "web";
  title: string;
  short: string;
  description: string;
  /** What we explore in this area (interests, not delivered products). */
  explores: string[];
  comingSoon?: boolean;
};

/** The six focus areas of NextGen FNT Tech. */
export const technologies: Technology[] = [
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    short: "AI & ML",
    description: "Exploring models that learn from data to recognise patterns, make predictions and support better decisions.",
    explores: ["Machine learning models", "Data analysis and prediction", "Natural language and intelligent assistants"],
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    short: "Computer Vision",
    description: "Teaching machines to see: detecting, recognising and tracking objects in images and video.",
    explores: ["Object detection and tracking", "Image classification", "Real-time camera applications"],
  },
  {
    id: "robotics",
    title: "Robotics & Automation",
    short: "Robotics",
    description: "Designing machines and control systems that sense, move and automate repetitive work.",
    explores: ["Robot design and control", "Sensors and embedded systems", "Intelligent automation"],
  },
  {
    id: "3d-printing",
    title: "3D Printing & Prototyping",
    short: "3D Printing",
    description: "Turning designs into physical prototypes to test ideas quickly before production.",
    explores: ["Rapid prototyping", "3D modelling for print", "Custom parts and enclosures"],
    comingSoon: true,
  },
  {
    id: "software",
    title: "Software Development",
    short: "Software",
    description: "Building reliable, maintainable software that turns ideas into tools people can use.",
    explores: ["Desktop and backend applications", "APIs and integrations", "Clean, scalable architecture"],
  },
  {
    id: "web",
    title: "Web Development",
    short: "Web",
    description: "Creating fast, accessible websites and web applications with modern technology.",
    explores: ["Modern web applications", "Interactive 3D web experiences", "Performance and accessibility"],
  },
];
