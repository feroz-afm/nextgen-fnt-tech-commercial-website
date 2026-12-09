export const site = {
  name: "NextGen FNT Tech",
  tagline: "Ideas Into Innovation.",
  parent: "A Fikron Group company",
  description:
    "NextGen FNT Tech, a Fikron Group company: AI & ML, computer vision, robotics, software and web development.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@yourwebsite.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+880 0000 000000",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
    address: "Dhaka, Bangladesh",
  },
  /** Official social pages. */
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61597350741435",
  },
};

export type NavItem = { href: string; label: string; note?: string };
export type NavGroup = { label: string; href?: string; items?: NavItem[] };

/** Main menu. Groups with items open as dropdowns on desktop. */
export const navGroups: NavGroup[] = [
  {
    label: "Shop",
    items: [
      { href: "/products", label: "All products", note: "Kits, robots and services" },
      { href: "/configure", label: "Configure in 3D", note: "Build your robot, see the price live" },
      { href: "/compare", label: "Compare robots", note: "Specs side by side" },
      { href: "/track", label: "Track order", note: "Order code + phone number" },
    ],
  },
  { label: "Solutions", href: "/solutions" },
  { label: "Academy", href: "/academy" },
  { label: "Projects", href: "/projects" },
  {
    label: "Company",
    items: [
      { href: "/about", label: "About us" },
      { href: "/services", label: "Services" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact & quote" },
    ],
  },
];

/** Flat list (mobile menu, footer). */
export const navLinks: NavItem[] = navGroups.flatMap((g) => g.items ?? [{ href: g.href!, label: g.label }]);
