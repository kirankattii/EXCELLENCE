"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { instrument, jakarta } from "@/components/hero-previews/fonts";
import {
  GRADUATES,
  HERO_COURSES,
  monthsLabel,
} from "@/data/heroOptions";
import "./london-hero.css";

const STATS = [
  ["1st", "CTH Centre in Goa"],
  ["40+", "Years of CTH UK"],
  ["100+", "Countries"],
];

const CARDS = HERO_COURSES;

export default function LondonHero({
  home = false,
  preview = false,
  visitHref = "/contact#admissions",
}: {
  home?: boolean;
  preview?: boolean;
  visitHref?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const len = CARDS.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % len), 3200);
    return () => window.clearInterval(t);
  }, [paused, len]);

  return (
    <section
      className={`${jakarta.className} relative flex flex-col overflow-hidden bg-[#00122E] text-white ${home ? "min-h-[85vh] sm:min-h-[70vh] pt-[4.85rem] sm:pt-24" : "min-h-svh"} ${preview ? "pt-[4.5rem] sm:pt-20" : ""}`}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]">
        <Image
          src="/images/london-cth-mobile-bg.jpg"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="lh-sky object-cover object-center md:hidden"
        />
        <Image
          src="/images/london-cth-bg.jpg"
          alt="Westminster and Tower Bridge at dusk"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="lh-sky hidden object-cover object-[50%_42%] md:block"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#00122E] to-transparent"
          aria-hidden="true"
        />
      </div>
      <div
        className="lh-lights pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="lh-veil pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="lh-beam pointer-events-none absolute inset-y-0 left-0 w-[55%]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[16%] left-1/2 h-[240px] w-[min(820px,92vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(242,206,99,0.22),rgba(2,38,83,0.08)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl shrink-0 flex-col items-center px-5 pt-5 text-center sm:pt-4">
        <p className="inline-flex max-w-[20.5rem] items-center gap-2 rounded-full bg-[#00153D]/55 px-3 py-1.5 text-[11px] leading-snug text-white ring-1 ring-[#F2CE63]/45 backdrop-blur-md sm:max-w-none sm:gap-2.5 sm:px-3.5 sm:text-sm">
          <span className="lh-dot size-2 shrink-0 rounded-full bg-[#F2CE63] shadow-[0_0_10px_#F2CE63]" />
          International Culinary &amp; Hospitality Education in Goa
        </p>
        <h1
          className={`${instrument.className} lh-hero-title mt-3.5 text-[clamp(2.45rem,6.8vw,5.4rem)] leading-[0.98] drop-shadow-[0_10px_30px_rgba(0,18,46,.55)] sm:mt-4`}
        >
          Don&apos;t Just Learn a Skill.
          <em className="gold-text-shine mt-1.5 block italic">
            Build a Global Career.
          </em>
        </h1>
        <p className="mt-3.5 max-w-xl text-[15px] leading-snug text-white/95 sm:mt-4 sm:text-[17px] sm:leading-normal">
          Professional training in Culinary, Patisserie, Bartending, Cruise
          Hospitality and Restaurant Service with CTH UK Qualifications.
        </p>
        <div className="mt-5 flex w-full flex-col items-center gap-2.5 sm:flex-row sm:justify-center sm:gap-2.5">
          <Link
            href="/courses"
            className="gold-shine inline-flex h-10 items-center justify-center gap-2 rounded-full pr-1 pl-4 text-[13px] font-bold text-[#00153D] transition hover:-translate-y-0.5 hover:brightness-105 sm:h-12 sm:gap-3 sm:pr-1.5 sm:pl-5 sm:text-sm"
          >
            Explore our courses
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#00153D] text-[#F2CE63] sm:hidden">
              <ArrowUpRight
                size={14}
                strokeWidth={2.4}
                className="block"
                aria-hidden="true"
              />
            </span>
            <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-[#00153D] sm:grid">
              <AnimatedArrow
                size={16}
                boxClassName="size-5"
                className="text-[#F2CE63]"
              />
            </span>
          </Link>
          <Link
            href={visitHref}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-white/10 px-4 text-[13px] font-bold text-white ring-1 ring-white/35 backdrop-blur-md transition hover:bg-white/20 sm:h-12 sm:gap-2 sm:px-5 sm:text-sm"
          >
            <Calendar size={14} className="text-[#F2CE63] sm:hidden" />
            <Calendar size={16} className="hidden text-[#F2CE63] sm:block" />
            Book a campus visit
          </Link>
        </div>

        <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5">
          <dl className="flex w-full max-w-xs justify-between gap-3 text-center sm:w-auto sm:justify-start sm:gap-5 sm:text-left">
            {STATS.map(([n, l]) => (
              <div key={l} className="whitespace-nowrap">
                <dt className="text-[11px] font-medium text-white/95 sm:text-xs">
                  {l}
                </dt>
                <dd
                  className={`${instrument.className} lh-title text-xl leading-none text-[#FFDF96] sm:text-2xl`}
                >
                  {n}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div
        className="relative z-10 min-h-[1rem] flex-1 sm:min-h-[2rem]"
        aria-hidden="true"
      />

      <div
        data-hero-dock
        className="relative z-10 mt-auto pb-8 sm:pb-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="relative h-[290px] pt-8 [perspective:1100px] sm:h-[320px]">
          {CARDS.map((c, i) => {
            let o = (i - idx + len) % len;
            if (o > len / 2) o -= len;
            const a = Math.abs(o);
            return (
              <div
                key={c.id}
                aria-hidden={a > 3}
                className="absolute top-10 left-1/2 -ml-[95px] h-[230px] w-[190px] transition-all duration-[900ms] ease-[cubic-bezier(.3,.8,.2,1)] sm:-ml-[105px] sm:h-[250px] sm:w-[210px]"
                style={{
                  transform: `translateX(${o * 112}%) translateY(${a * a * 7}px) translateZ(${a * a * 28}px) rotateY(${-o * 16}deg) rotateZ(${o * 2}deg)`,
                  opacity: a > 3 ? 0 : 1,
                  zIndex: 10 - a,
                  pointerEvents: a > 3 ? "none" : "auto",
                }}
              >
                <Link
                  href={c.href}
                  tabIndex={a > 3 ? -1 : 0}
                  className="flex h-full flex-col rounded-3xl bg-white/90 p-2 text-[#00153D] shadow-2xl backdrop-blur"
                >
                  <span className="relative flex-1 overflow-hidden rounded-2xl">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="240px"
                      style={{ objectPosition: c.pos }}
                      className="object-cover"
                    />
                  </span>
                  <span className="px-2 pt-3 pb-1.5">
                    <span className="block font-bold">{c.name}</span>
                    <span className="text-xs text-[#2B4775]">
                      {c.award.replace("CTH ", "")}, {monthsLabel(c.months)}
                    </span>
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 mt-6 flex items-center justify-center gap-2 px-2 sm:gap-4">
          <button
            type="button"
            aria-label="Previous card"
            onClick={() => setIdx((idx + len - 1) % len)}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00153D]/70 backdrop-blur hover:bg-[#00153D]"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex items-center gap-3 rounded-full bg-[#00153D]/70 py-1.5 pr-4 pl-1.5 text-xs backdrop-blur-md sm:pr-5 sm:text-sm">
            <div className="flex -space-x-3">
              {GRADUATES.map((g) => (
                <span
                  key={g.name}
                  className="relative size-10 overflow-hidden rounded-full ring-2 ring-[#00153D]"
                >
                  <Image
                    src={g.face}
                    alt={g.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>
              ))}
            </div>
            <span>Join our CTH UK graduates</span>
          </div>
          <button
            type="button"
            aria-label="Next card"
            onClick={() => setIdx((idx + 1) % len)}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00153D]/70 backdrop-blur hover:bg-[#00153D]"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
