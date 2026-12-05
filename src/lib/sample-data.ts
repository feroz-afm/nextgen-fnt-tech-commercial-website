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

export const sampleProjects = [
  {
    slug: "robotic-arm-demo",
    title: "Robotic Arm Demo",
    category: "Robotics",
    description: "A controlled arm that picks and places objects.",
  },
  {
    slug: "object-tracking-demo",
    title: "Object Tracking Demo",
    category: "Computer Vision",
    description: "Camera-based detection and tracking in real time.",
  },
  {
    slug: "autonomous-car-demo",
    title: "Autonomous Car Demo",
    category: "Robotics",
    description: "A small car that drives itself along a marked track.",
  },
  {
    slug: "recognition-model-demo",
    title: "Recognition Model Demo",
    category: "AI & ML",
    description: "A model trained on a small custom dataset.",
  },
];

export const samplePosts = [
  {
    slug: "introducing-nextgen-fnt-tech",
    title: "Introducing NextGen FNT Tech",
    excerpt: "Welcome to NextGen FNT Tech, a Fikron Group company.",
    body:
      "We are focused on exploring technology, developing innovative ideas, and building practical solutions.\n\nOur areas of focus are AI and machine learning, computer vision, robotics and automation, software development and web development. 3D printing and prototyping is coming soon.\n\nThis is just the beginning. Stay connected and be part of our journey!",
  },
];
