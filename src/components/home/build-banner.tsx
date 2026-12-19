"use client";

import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import T from "@/i18n/T";
import { useCalm } from "@/lib/preferences";
import { phoneHref } from "@/lib/site";

/**
 * Last call to action on the home page: a pixel-art loop of a developer at work (from Feroz's GitHub profile,
 * converted from GIF to a 100 KB video) next to "Have a project in mind?". The loop stops in calm mode.
 */
export function BuildBanner() {
  const video = useRef<HTMLVideoElement>(null);
  const calm = useCalm();

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (calm) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [calm]);

  return (
    <section aria-labelledby="build-title" className="border-t border-line py-24">
      <div className="page-x">
        <div className="relative isolate grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] bg-night p-4 text-white shadow-[0_40px_80px_-40px_rgb(8_27_58/0.7)] sm:p-7 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(30rem_18rem_at_90%_10%,rgb(240_100_14/0.35),transparent_70%)]" />
          <div className="relative rounded-[1.6rem] bg-[#0b1020] p-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)]">
            <video
              ref={video}
              src="/videos/workspace-loop.mp4"
              poster="/videos/workspace-loop.jpg"
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
              className="block aspect-video w-full rounded-[1.25rem] object-cover [image-rendering:pixelated]"
            />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.12em] text-white uppercase backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34d399]" />
              <T>Building</T>
            </span>
          </div>
          <div className="px-2 pb-4 lg:px-0 lg:pr-6 lg:pb-0">
            <p className="font-mono text-xs tracking-[0.12em] text-[#ff8a3d] uppercase">
              <T>Let&apos;s build it</T>
            </p>
            <h2 id="build-title" className="mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.02em] sm:text-[2.9rem]">
              <T>Have a project in mind? Our team is ready to build it.</T>
            </h2>
            <p className="mt-4 text-lg leading-8 text-white/70">
              <T>Websites, apps, AI and robotics, from the first idea to a working product.</T>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary focus-ring">
                <T>Start your project</T> <ArrowRight size={16} aria-hidden />
              </Link>
              <a href={phoneHref} className="btn focus-ring !border-white/35 !text-white hover:!border-accent hover:!text-on-accent">
                <Phone size={15} aria-hidden /> <T>Call us</T>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
