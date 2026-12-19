import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";
import T from "@/i18n/T";
import { Scene3D } from "@/components/ui/scene-3d";

export default function NotFound() {
  return (
    <section className="hero-band tint-blue relative overflow-hidden">
      <div className="page-x relative flex flex-col items-center pt-44 pb-28 text-center">
        <Scene3D icon={<Compass className="h-10 w-10" strokeWidth={1.6} />} />
        <p className="eyebrow-chip mt-6 font-mono text-sm">404</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          <T>Page not found</T>
        </h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          <T>The page you are looking for does not exist or has moved.</T>
        </p>
        <Link href="/" className="btn btn-primary focus-ring mt-8">
          <ArrowLeft size={16} aria-hidden /> <T>Back to home</T>
        </Link>
      </div>
    </section>
  );
}
