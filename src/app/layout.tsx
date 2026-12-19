import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CalmToggle } from "@/components/ui/calm-toggle";
import { PointerFX } from "@/components/ui/pointer-fx";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { preferenceScript } from "@/lib/preference-keys";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – ${site.headline}`, template: `%s – ${site.name}` },
  description: site.description,
  icons: { icon: "/images/logo.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} – ${site.tagline}`,
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: `${site.name} – ${site.tagline}` }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fbfaf8" };

const fonts =
  "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Inter:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-calm="false" data-lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the saved language and calm mode before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href={fonts} rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-bg font-sans text-fg antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              slogan: site.tagline,
              url: site.url,
              logo: `${site.url}/images/logo.png`,
              parentOrganization: { "@type": "Organization", name: "Fikron Group" },
              sameAs: [site.social.facebook],
            }),
          }}
        />
        {/* Slow drifting colour glows behind the page. */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="orb absolute -top-44 -right-44 h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[120px]" />
          <div className="orb absolute top-[35%] -left-52 h-[40rem] w-[40rem] rounded-full bg-accent2/10 blur-[130px] [animation-delay:-8s]" />
          <div className="orb absolute right-[20%] -bottom-48 h-[32rem] w-[32rem] rounded-full bg-teal/10 blur-[120px] [animation-delay:-15s]" />
        </div>
        <div id="scroll-bar" aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-accent" />
        <CartProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </CartProvider>
        <CalmToggle />
        <PointerFX />
      </body>
    </html>
  );
}
