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

export type NavItem = { href: string; label: string };

/** Main menu, in the order of the brief. */
export const navLinks: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/technologies", label: "Technologies" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/founders", label: "Founders" },
  { href: "/contact", label: "Contact" },
];

/** Footer-only links. */
export const moreLinks: NavItem[] = [{ href: "/news", label: "News & Updates" }];
