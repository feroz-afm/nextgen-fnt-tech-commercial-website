import Link from "next/link";
import { site } from "@/lib/site";
import { NewsletterForm } from "@/components/newsletter/newsletter-form";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 py-12 text-sm text-mute">
      <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <strong className="text-base text-white">{site.name}</strong>
          <p className="mt-2">
            {site.tagline}
            <br />
            {site.parent}.
          </p>
          <p className="mt-4">
            {site.contact.email} · {site.contact.phone}
          </p>
          <div className="mt-5">
            <p className="mb-2 text-xs uppercase tracking-widest">Follow us</p>
            <SocialLinks />
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Company</h4>
          <ul className="grid gap-2">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/solutions" className="hover:text-white">Solutions</Link></li>
            <li><Link href="/academy" className="hover:text-white">Academy</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Shop</h4>
          <ul className="grid gap-2">
            <li><Link href="/products" className="hover:text-white">Products</Link></li>
            <li><Link href="/configure" className="hover:text-white">Configure in 3D</Link></li>
            <li><Link href="/compare" className="hover:text-white">Compare robots</Link></li>
            <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
            <li><Link href="/track" className="hover:text-white">Track order</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact & quote</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Stay in the loop</h4>
          <p className="mb-3">New robots, courses and offers. No spam.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="container-x mt-10 border-t border-white/10 pt-6 text-xs">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
