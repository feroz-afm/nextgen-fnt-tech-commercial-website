// Placeholder content. It is used by the seed script, and shown on the site
// when no database is configured, so the site can be previewed without one.
// Replace it with your real catalog, projects and posts.

export const sampleProducts = [
  {
    slug: "robotics-starter-kit",
    name: "Robotics Starter Kit",
    category: "Robotics",
    summary: "A compact robotic platform for learning and prototyping.",
    description:
      "Chassis, motors, sensors and a microcontroller in one kit. Build a line follower, an obstacle-avoiding robot or your own design.",
    price: 8500,
    stock: 20,
    comingSoon: false,
  },
  {
    slug: "ai-vision-module",
    name: "AI Vision Module",
    category: "Computer Vision",
    summary: "Camera module with on-device recognition for detection and tracking.",
    description:
      "A ready-to-use camera board that runs detection models on the device. Use it for counting, tracking or quality checks.",
    price: 12500,
    stock: 10,
    comingSoon: false,
  },
  {
    slug: "line-follower-car",
    name: "Line Follower Car",
    category: "Robotics",
    summary: "A small autonomous car that follows a track.",
    description: "Assembled car with IR sensors and a tuned controller. Good for demos, classrooms and competitions.",
    price: 4500,
    stock: 15,
    comingSoon: false,
  },
  {
    slug: "custom-prototype",
    name: "Custom Prototype",
    category: "Services",
    summary: "Tell us your idea and we build a working prototype.",
    description: "From sketch to working hardware or software. Price depends on scope; we send a quote after review.",
    price: null,
    stock: 999,
    comingSoon: false,
  },
  {
    slug: "3d-printed-parts",
    name: "3D Printed Parts",
    category: "3D Printing",
    summary: "Custom parts for prototypes and small runs.",
    description: "Send us your model and get printed parts. This service is launching soon.",
    price: null,
    stock: 0,
    comingSoon: true,
  },
];

/**
 * Project placeholders, one per category. They are labelled on the site and
 * should be replaced with real projects in the admin panel.
 */
export const sampleProjects = [
  { slug: "placeholder-ai-ml", title: "AI & ML project", category: "AI & ML", description: "Placeholder: details of our first AI and machine learning project will be published here.", isSample: true },
  { slug: "placeholder-computer-vision", title: "Computer vision project", category: "Computer Vision", description: "Placeholder: details of our computer vision work will be published here.", isSample: true },
  { slug: "placeholder-robotics", title: "Robotics project", category: "Robotics", description: "Placeholder: details of our robotics and automation work will be published here.", isSample: true },
  { slug: "placeholder-software", title: "Software project", category: "Software", description: "Placeholder: details of our software development work will be published here.", isSample: true },
  { slug: "placeholder-web", title: "Web development project", category: "Web Development", description: "Placeholder: details of our web development work will be published here.", isSample: true },
  { slug: "placeholder-experimental", title: "Experimental project", category: "Experimental", description: "Placeholder: early experiments and prototypes will be shared here.", isSample: true },
];

/** News posts. The first is the real launch announcement; the rest are labelled samples. */
export const samplePosts = [
  {
    slug: "introducing-nextgen-fnt-tech",
    title: "Introducing NextGen FNT Tech",
    category: "Announcement",
    isSample: false,
    excerpt: "Welcome to NextGen FNT Tech, A Fikron Group Company.",
    body:
      "We are focused on exploring technology, developing innovative ideas, and building practical solutions.\n\nOur areas of focus are artificial intelligence and machine learning, computer vision, robotics and automation, software development and web development. 3D printing and prototyping is coming soon.\n\nOur vision is to transform ideas into meaningful innovations through technology, creativity, research, and engineering.\n\nThis is just the beginning. Stay connected and be part of our journey!",
  },
  {
    slug: "sample-research-update",
    title: "Research update (sample)",
    category: "Research Update",
    isSample: true,
    excerpt: "Sample post: research progress and findings will be shared in posts like this.",
    body: "This is sample content. Replace it with a real research update from the admin panel.",
  },
  {
    slug: "sample-new-project",
    title: "New project announcement (sample)",
    category: "New Project",
    isSample: true,
    excerpt: "Sample post: new projects will be announced here when they start.",
    body: "This is sample content. Replace it with a real project announcement from the admin panel.",
  },
  {
    slug: "sample-technology-insight",
    title: "Technology insight (sample)",
    category: "Technology Insight",
    isSample: true,
    excerpt: "Sample post: notes and explainers on the technologies we explore.",
    body: "This is sample content. Replace it with a real article from the admin panel.",
  },
  {
    slug: "sample-upcoming-initiative",
    title: "Upcoming initiative (sample)",
    category: "Upcoming Initiative",
    isSample: true,
    excerpt: "Sample post: plans such as 3D printing and prototyping will be announced here.",
    body: "This is sample content. Replace it with a real announcement from the admin panel.",
  },
];
