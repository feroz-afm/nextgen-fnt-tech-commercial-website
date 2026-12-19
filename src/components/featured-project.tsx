"use client";

import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import T from "@/i18n/T";
import { useCalm } from "@/lib/preferences";

const tags = ["Robotics & embedded", "ESP32", "OLED display", "Bangla on screen"];

/**
 * Our first real build: a Victory Day (16 December) display made with an ESP32 and an OLED screen.
 * The video plays silently while it is on screen (not in calm mode); one button turns the sound on.
 */
export function FeaturedProject({ onProjectsPage = false }: { onProjectsPage?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const calm = useCalm();

  // Play while visible, pause when scrolled away. Calm mode never starts it on its own.
  useEffect(() => {
    const v = video.current;
    if (!v || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !calm) v.play().catch(() => {});
        else if (!e.isIntersecting) v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [calm]);

  function toggleSound() {
    const v = video.current;
    if (!v) return;
    v.muted = sound;
    if (!sound) {
      v.currentTime = v.currentTime < 1 ? 0 : v.currentTime;
      v.play().catch(() => {});
    }
    setSound(!sound);
  }

  function togglePlay() {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div className="relative mx-auto w-[min(17rem,78vw)] sm:w-[18.75rem]" data-tilt="0">
        <div className="relative rounded-[2.6rem] bg-[#0b1020] p-3 shadow-[0_40px_80px_-30px_rgb(8_27_58/0.7),inset_0_0_0_2px_#2a3554]">
          <div aria-hidden className="absolute top-[1.35rem] left-1/2 z-10 h-[1.35rem] w-[5.5rem] -translate-x-1/2 rounded-full bg-black" />
          <video
            ref={video}
            src="/videos/victory-day-oled.mp4"
            poster="/videos/victory-day-oled.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="Video: an ESP32 and OLED display showing the map and flag of Bangladesh with the words 16 December Victory Day, then Presented by NextGen FNT"
            className="block aspect-[9/16] w-full rounded-[2rem] bg-black object-cover"
          />
          <div className="absolute inset-x-6 bottom-6 flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={sound}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-[0.8rem] font-semibold text-fg shadow-soft backdrop-blur"
            >
              {sound ? <Volume2 size={15} aria-hidden /> : <VolumeX size={15} aria-hidden />}
              {sound ? <T>Sound on</T> : <T>Watch with sound</T>}
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause video" : "Play video"}
              className="focus-ring ml-auto grid h-9 w-9 place-items-center rounded-full bg-white/90 text-fg shadow-soft backdrop-blur"
            >
              {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
            </button>
          </div>
        </div>
        {/* Side labels: desktop only (.foot-chip sets its own display, so the wrapper hides them). */}
        <div aria-hidden className="hidden sm:block">
          <span className="foot-chip c0 absolute top-16 -left-16 bg-surface">ESP32</span>
          <span className="foot-chip c1 absolute top-52 -right-20 bg-surface">
            <T>OLED display</T>
          </span>
          <span className="foot-chip c2 absolute bottom-28 -left-20 bg-surface" lang="bn">
            ১৬ ডিসেম্বর
          </span>
        </div>
      </div>

      <div>
        <p className="kicker-line">
          <span aria-hidden className="h-px w-8 bg-accent" />
          <T>Featured project</T>
        </p>
        <h2 className="mt-5 text-4xl leading-[1.08] font-semibold tracking-[-0.025em] sm:text-[3.4rem]">
          <T>Victory Day display,</T> <span className="scribble">
            <T>built by us.</T>
          </span>
        </h2>
        <p className="mt-6 text-lg leading-8 text-muted">
          <T>{"An ESP32 board and a small OLED screen on a breadboard. For Victory Day, 16 December, it shows the map and flag of Bangladesh with “১৬ ডিসেম্বর বিজয় দিবস”, then “Presented by NextGen FNT”."}</T>
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {tags.map((t, i) => (
            <li key={t} className={`foot-chip c${i % 4}`}>
              <T>{t}</T>
            </li>
          ))}
        </ul>
        {onProjectsPage ? null : (
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects#victory-day" className="btn btn-primary focus-ring">
              <T>See the project</T> <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/projects" className="btn focus-ring">
              <T>All projects</T>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
