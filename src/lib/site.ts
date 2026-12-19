export const site = {
  name: "NextGen FNT Tech",
  tagline: "Ideas Into Innovation.",
  parent: "A Fikron Group Company",
  headline: "Engineering Tomorrow. Innovating Today.",
  description:
    "NextGen FNT Tech, A Fikron Group Company, explores emerging technologies in AI & machine learning, computer vision, robotics & automation, software and web development.",
  vision:
    "To transform ideas into meaningful innovations through technology, creativity, research, and engineering.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Official contact details. Email and phone can be overridden in .env. */
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "nextgenfnt@gmail.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "01411682959",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
    address: "Bangladesh",
  },
  /** Official social pages. */
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61597350741435",
  },
};

/** `tel:` link for the official number (digits and a leading + only). */
export const phoneHref = `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;
export const emailHref = `mailto:${site.contact.email}`;

export type NavItem = { href: string; label: string; summary?: string };

/** Main menu, in the order of the brief. The summary line shows in the mobile menu. */
export const navLinks: NavItem[] = [
  { href: "/", label: "Home", summary: "Start here: who we are and what we build" },
  { href: "/about", label: "About", summary: "Who we are, our approach, vision and mission" },
  { href: "/technologies", label: "Technologies", summary: "The six technology areas we work in" },
  { href: "/research", label: "Research", summary: "The questions we want to explore" },
  { href: "/projects", label: "Projects", summary: "Our projects and portfolio" },
  { href: "/founders", label: "Founders", summary: "Meet the three founders" },
  { href: "/contact", label: "Contact", summary: "Email, phone, Facebook and a message form" },
];

/** Footer and mobile-menu extras. */
export const moreLinks: NavItem[] = [{ href: "/news", label: "News & Updates" }];

/** Words in the scrolling ticker on the home page. */
export const marqueeItems = [
  "AI & Machine Learning",
  "Computer Vision",
  "Robotics & Automation",
  "Software Development",
  "Web Development",
  "3D Printing: coming soon",
  "A Fikron Group Company",
];
