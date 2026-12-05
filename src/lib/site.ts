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
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/track", label: "Track order" },
  { href: "/contact", label: "Contact" },
];
