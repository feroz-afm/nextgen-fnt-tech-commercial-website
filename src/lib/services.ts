import type { Technology } from "./technologies";

export type ServiceCategory = {
  id: string;
  /** Technology icon and colour to reuse. */
  tech: Technology["id"];
  title: string;
  summary: string;
  services: { name: string; text: string }[];
  /** Who it is for, one short line. */
  goodFor: string;
  comingSoon?: boolean;
};

/** The services NextGen FNT Tech offers, in five categories. Edit here; the Services page updates. */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "web-development",
    tech: "web",
    title: "Web Development",
    summary: "Fast, modern websites and web apps that look good on every screen.",
    goodFor: "Businesses, shops, schools, organisations and personal brands.",
    services: [
      { name: "Company websites", text: "A professional website that tells people who you are and how to reach you." },
      { name: "Landing pages", text: "One focused page for a product, event or campaign." },
      { name: "E-commerce websites", text: "Show products, take orders and manage them online." },
      { name: "Web apps and dashboards", text: "Online tools with logins, data and reports." },
      { name: "Redesign and speed-up", text: "Make an existing site faster, cleaner and mobile-friendly." },
    ],
  },
  {
    id: "software-development",
    tech: "software",
    title: "Software Development",
    summary: "Custom software that fits the way you work, built to be reliable.",
    goodFor: "Businesses and teams that want to save time with the right tools.",
    services: [
      { name: "Business management software", text: "Inventory, sales, billing, staff and other everyday records." },
      { name: "Desktop and backend applications", text: "Software that runs on your computers or servers." },
      { name: "APIs and integrations", text: "Connect your systems so data moves between them on its own." },
      { name: "Databases and reports", text: "Organise your data and turn it into clear reports." },
      { name: "Maintenance and updates", text: "Keep your software working, secure and up to date." },
    ],
  },
  {
    id: "ai-ml",
    tech: "ai-ml",
    title: "AI & Machine Learning",
    summary: "Smart features that learn from data and help you decide faster.",
    goodFor: "Organisations that have data and want to use it better.",
    services: [
      { name: "Machine learning models", text: "Models trained on your data to classify, predict or recommend." },
      { name: "Data analysis and prediction", text: "Find patterns in your data and forecast what comes next." },
      { name: "Chatbots and AI assistants", text: "Answer questions for your customers or team, any time." },
      { name: "Image and video recognition", text: "Detect, count and recognise objects with cameras." },
      { name: "AI in your existing app", text: "Add AI features to software you already use." },
    ],
  },
  {
    id: "robotics-automation",
    tech: "robotics",
    title: "Robotics & Automation",
    summary: "Devices and machines that sense, move and do repetitive work for you.",
    goodFor: "Factories, farms, offices, homes and learning projects.",
    services: [
      { name: "Custom robots", text: "Robots designed and built for a specific task." },
      { name: "IoT devices", text: "Connected devices with ESP32 and Arduino that report and react." },
      { name: "Sensors and displays", text: "Measure the world and show it, like our Victory Day display." },
      { name: "Process automation", text: "Automate a repetitive step with sensors and controllers." },
      { name: "Home and office automation", text: "Control lights, devices and alerts automatically." },
    ],
  },
  {
    id: "3d-printing",
    tech: "3d-printing",
    title: "3D Printing & Prototyping",
    summary: "From a design on screen to a real part in your hand.",
    goodFor: "Inventors, engineers, students and product makers.",
    comingSoon: true,
    services: [
      { name: "Rapid prototyping", text: "A first physical version of your idea to test quickly." },
      { name: "3D modelling", text: "Turn sketches or measurements into print-ready 3D models." },
      { name: "Custom parts and enclosures", text: "Cases, holders and replacement parts made to fit." },
    ],
  },
];
