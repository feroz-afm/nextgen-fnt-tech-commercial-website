export type ResearchArea = {
  id: string;
  title: string;
  /** Category word used to pick the illustration. */
  art: string;
  summary: string;
  questions: string[];
};

/** Research interests: what we want to explore, not completed results. */
export const researchAreas: ResearchArea[] = [
  {
    id: "ai-research",
    title: "Artificial Intelligence Research",
    art: "AI",
    summary: "Studying how learning systems can be made more accurate, efficient and useful in everyday problems.",
    questions: ["How can small datasets train reliable models?", "Where can AI support people's decisions?"],
  },
  {
    id: "computer-vision",
    title: "Computer Vision Applications",
    art: "Vision",
    summary: "Exploring how cameras and vision models can recognise, measure and track the world around them.",
    questions: ["Which tasks can run in real time on low-cost hardware?", "How do we keep vision systems robust in real conditions?"],
  },
  {
    id: "intelligent-automation",
    title: "Intelligent Automation",
    art: "Automation",
    summary: "Combining sensors, control and AI so machines can take on repetitive work safely.",
    questions: ["Which manual processes are good candidates for automation?", "How do robots and people work side by side?"],
  },
  {
    id: "engineering-experiments",
    title: "Engineering Experiments",
    art: "Engineering",
    summary: "Building and testing prototypes to learn quickly what works, and why.",
    questions: ["How fast can an idea become a working prototype?", "What do we learn when a design fails?"],
  },
  {
    id: "innovative-solutions",
    title: "Innovative Technology Solutions",
    art: "Solutions",
    summary: "Connecting AI, hardware and software to explore practical answers to real problems.",
    questions: ["Which local problems can technology help with?", "How do we keep solutions simple and affordable?"],
  },
];
