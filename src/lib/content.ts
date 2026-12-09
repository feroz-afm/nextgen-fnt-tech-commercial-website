// Content for the Compare, Solutions and Academy pages.
// Values marked as samples are placeholders: replace them with your real details.

/** Extra comparison rows for each showcase robot (keyed by model id). Sample values. */
export const compareDetails: Record<string, Record<string, string>> = {
  "nx-1": {
    "Best for": "Schools, clubs and first robotics projects",
    Drive: "4 wheels, 4 motors",
    Sensors: "LiDAR, front sensor bar",
    Controller: "ESP32 (Wi-Fi + Bluetooth)",
    Programming: "Blocks, Arduino C++, MicroPython",
    "Run time": "About 2 hours",
    "Skill level": "Beginner to intermediate",
  },
  "vision-scout": {
    "Best for": "AI and computer vision projects, research",
    Drive: "6 wheels, rocker rails",
    Sensors: "Stereo AI camera, optional LiDAR",
    Controller: "Single-board computer + motor board",
    Programming: "Python, OpenCV, ROS 2",
    "Run time": "About 2.5 hours",
    "Skill level": "Intermediate to advanced",
  },
  "line-racer": {
    "Best for": "Line-follower competitions and PID tuning",
    Drive: "2 wheels + ball caster",
    Sensors: "5-channel IR array",
    Controller: "Arduino-compatible board",
    Programming: "Arduino C++",
    "Run time": "About 1.5 hours",
    "Skill level": "Beginner",
  },
};

export type Solution = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  points: string[];
  offer: string[];
};

export const solutions: Solution[] = [
  {
    slug: "education",
    title: "Education & STEM labs",
    category: "Robotics",
    summary: "Robotics and coding labs for schools, colleges and clubs, from the first kit to a full classroom.",
    points: ["Hands-on lessons students remember", "Kits that grow from blocks to Python", "Ready for competitions and science fairs"],
    offer: ["Lab setup and installation", "Robot kits for every age", "Teacher training and lesson plans"],
  },
  {
    slug: "industry",
    title: "Industry & automation",
    category: "Robotics arm",
    summary: "Automation for factories and workshops: pick-and-place, conveyors, counting and inspection.",
    points: ["Cut repetitive manual work", "Consistent quality checks", "Data from every shift"],
    offer: ["Custom robotic arms and fixtures", "Vision-based inspection", "PLC and IoT integration"],
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    category: "Autonomous car",
    summary: "Field robots and smart sensors for farms: monitoring crops, water and greenhouses.",
    points: ["See crop health early", "Save water with smart irrigation", "Less walking, more data"],
    offer: ["Soil and climate sensor networks", "Camera-based crop monitoring", "Autonomous field rovers (prototype)"],
  },
  {
    slug: "research",
    title: "Research & universities",
    category: "AI model",
    summary: "Platforms for AI, computer vision and robotics research, with open software and support.",
    points: ["Open hardware you can modify", "ROS 2 and Python ready", "Fast prototyping for theses"],
    offer: ["Research robot platforms", "Custom sensors and payloads", "Project consultancy for students"],
  },
];

export type Course = {
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  age: string;
  duration: string;
  format: string;
  summary: string;
  topics: string[];
};

/** Sample course list: set real durations, schedules and fees before launch. */
export const courses: Course[] = [
  {
    slug: "robotics-beginners",
    title: "Robotics for Beginners",
    level: "Beginner",
    age: "Age 10+",
    duration: "8 weeks",
    format: "In person, Dhaka",
    summary: "Build and program your first robot car, step by step.",
    topics: ["Motors and sensors", "Block coding", "Line following", "Obstacle avoidance"],
  },
  {
    slug: "arduino-iot",
    title: "Arduino & IoT",
    level: "Intermediate",
    age: "Age 14+",
    duration: "6 weeks",
    format: "In person or online",
    summary: "Electronics, Arduino C++ and connected devices you can control from a phone.",
    topics: ["Circuits and breadboards", "Arduino C++", "ESP32 and Wi-Fi", "Dashboards and alerts"],
  },
  {
    slug: "ai-computer-vision",
    title: "AI & Computer Vision with Python",
    level: "Advanced",
    age: "University and professionals",
    duration: "8 weeks",
    format: "Online with lab days",
    summary: "Train models and make robots that see, using Python and OpenCV.",
    topics: ["Python for AI", "OpenCV basics", "Object detection", "Deploying on a robot"],
  },
  {
    slug: "competition-prep",
    title: "Robotics Competition Prep",
    level: "Intermediate",
    age: "Age 12+",
    duration: "4 weeks",
    format: "In person, Dhaka",
    summary: "Get a team ready for line-follower and maze competitions.",
    topics: ["Chassis design", "PID tuning", "Strategy and testing", "Mock competition"],
  },
];
