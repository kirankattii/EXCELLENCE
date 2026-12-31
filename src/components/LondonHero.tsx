"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { instrument, jakarta } from "@/components/hero-previews/fonts";
import { GRADUATES, HERO_COURSES, enrollHref, monthsLabel } from "@/data/heroOptions";
import "./london-hero.css";

const STATS = [
  ["40+", "Years of CTH UK"],
  ["100+", "Countries"],
  ["100%", "Placement"],
];

export default function LondonHero({
  home = false,
  preview = false,
  visitHref = "/contact#admissions",
}: {
  home?: boolean;
  preview?: boolean;
  visitHref?: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const course = HERO_COURSES[active];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % HERO_COURSES.length), 5200);
    return () => window.clearTimeout(t);
  }, [active, paused]);

  const pick = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  return (
    <section
      className={`${jakarta.className} relative flex flex-col overflow-hidden bg-[#00122E] text-white ${home ? "min-h-[85vh] sm:min-h-[70vh] pt-[4.85rem] sm:pt-24" : "min-h-svh"} ${preview ? "pt-[4.5rem] sm:pt-20" : ""}`}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0">
        <Image src="/images/london-cth-mobile-bg.jpg" alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="lh-sky object-cover object-center md:hidden" />
        <Image src="/images/london-cth-bg.jpg" alt="Westminster and Tower Bridge at dusk" fill loading="eager" fetchPriority="high" sizes="100vw" className="lh-sky hidden object-cover object-[50%_42%] md:block" />
      </div>
      <div className="lh-lights pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="lh-veil pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="lh-beam pointer-events-none absolute inset-y-0 left-0 w-[55%]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-[16%] left-1/2 h-[240px] w-[min(820px,92vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(242,206,99,0.22),rgba(2,38,83,0.08)_48%,transparent_72%)] blur-2xl" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl shrink-0 flex-col items-center px-5 pt-5 text-center sm:pt-4">
        <p className="inline-flex max-w-[20.5rem] items-center gap-2 rounded-full bg-[#00153D]/55 px-3 py-1.5 text-[11px] leading-snug text-white ring-1 ring-[#F2CE63]/45 backdrop-blur-md sm:max-w-none sm:gap-2.5 sm:px-3.5 sm:text-sm">
          <span className="lh-dot size-2 shrink-0 rounded-full bg-[#F2CE63] shadow-[0_0_10px_#F2CE63]" />
          International Culinary &amp; Hospitality Education in Goa
        </p>
        <h1 className={`${instrument.className} lh-hero-title mt-3.5 text-[clamp(2.45rem,6.8vw,5.4rem)] leading-[0.98] drop-shadow-[0_10px_30px_rgba(0,18,46,.55)] sm:mt-4`}>
          Don&apos;t Just Learn a Skill.
          <em className="gold-text-shine mt-1.5 block italic">Build a Global Career.</em>
        </h1>
        <p className="mt-3.5 max-w-xl text-[15px] leading-snug text-white/95 sm:mt-4 sm:text-[17px] sm:leading-normal">Professional training in Culinary, Patisserie, Bartending, Cruise Hospitality and Restaurant Service with CTH UK Qualifications.</p>
        <div className="mt-5 flex w-full flex-col items-center gap-2.5 sm:flex-row sm:justify-center sm:gap-2.5">
          <Link href="/courses" className="gold-shine inline-flex h-10 items-center justify-center gap-2 rounded-full pr-1 pl-4 text-[13px] font-bold text-[#00153D] transition hover:-translate-y-0.5 hover:brightness-105 sm:h-12 sm:gap-3 sm:pr-1.5 sm:pl-5 sm:text-sm">
            Explore our courses
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#00153D] text-[#F2CE63] sm:hidden">
              <ArrowUpRight size={14} strokeWidth={2.4} className="block" aria-hidden="true" />
            </span>
            <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-[#00153D] sm:grid">
              <AnimatedArrow size={16} boxClassName="size-5" className="text-[#F2CE63]" />
            </span>
          </Link>
          <Link href={visitHref} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-white/10 px-4 text-[13px] font-bold text-white ring-1 ring-white/35 backdrop-blur-md transition hover:bg-white/20 sm:h-12 sm:gap-2 sm:px-5 sm:text-sm">
            <Calendar size={14} className="text-[#F2CE63] sm:hidden" />
            <Calendar size={16} className="hidden text-[#F2CE63] sm:block" />
            Book a campus visit
          </Link>
        </div>

        <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5">
          <div className="hidden items-center gap-3 rounded-full bg-[#00153D]/50 py-1 pr-4 pl-1 text-sm backdrop-blur-md ring-1 ring-white/15 sm:flex">
            <div className="flex -space-x-3">
              {GRADUATES.map((g) => (
                <span key={g.name} className="relative size-9 overflow-hidden rounded-full ring-2 ring-[#00153D]">
                  <Image src={g.face} alt={g.name} fill sizes="72px" className="object-cover" />
                </span>
              ))}
            </div>
            <span>Join our CTH graduates</span>
          </div>
          <dl className="flex w-full max-w-xs justify-between gap-3 text-center sm:w-auto sm:justify-start sm:gap-5 sm:text-left">
            {STATS.map(([n, l]) => (
              <div key={l} className="whitespace-nowrap">
                <dt className="text-[10px] text-white/75 sm:text-[11px]">{l}</dt>
                <dd className={`${instrument.className} lh-title text-xl leading-none text-[#FFDF96] sm:text-2xl`}>{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="relative z-10 min-h-[3.5rem] flex-1 sm:min-h-[10svh]" aria-hidden="true" />

      <div
        className={`relative z-10 mx-auto w-full max-w-[1500px] shrink-0 px-4 pt-1 pb-8 sm:mt-auto sm:px-8 sm:pt-3 sm:pb-4 ${home ? "sm:pr-20" : ""}`}
        onMouseEnter={() => setPaused(true)}
        onFocus={() => setPaused(true)}
      >
        <div data-hero-dock className="overflow-hidden rounded-[24px] bg-[#00153D]/50 p-2 ring-1 ring-white/20 backdrop-blur-xl sm:rounded-[28px] sm:p-2.5">
          <div key={course.id} className="flex items-center gap-3 rounded-[18px] bg-white/8 p-2.5 sm:gap-4 sm:p-3">
            <Link href={course.href} className="relative size-14 shrink-0 overflow-hidden rounded-2xl sm:size-24">
              <Image src={course.image} alt={course.full} fill sizes="120px" style={{ objectPosition: course.pos }} className="object-cover" />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold tracking-wide text-[#F2CE63] uppercase sm:text-xs">
                {course.award}
                <span className="hidden sm:inline"> · {monthsLabel(course.months)}</span>
              </p>
              <h2 className="text-[15px] leading-snug font-extrabold tracking-tight sm:truncate sm:text-xl">{course.full}</h2>
              <p className="mt-0.5 hidden truncate text-sm text-white/80 sm:block">{course.copy}</p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/15">
                <div key={`${course.id}-${paused}`} className={`lh-progress h-full rounded-full bg-[#F2CE63] ${paused ? "w-full" : ""}`} style={{ ["--dur"]: "5.2s" } as React.CSSProperties} />
              </div>
            </div>
            <div className="hidden shrink-0 gap-2 sm:flex">
              <Link href={course.href} className="inline-flex h-10 items-center justify-center rounded-full bg-[#F2CE63] px-4 text-sm font-bold text-[#00153D] hover:bg-[#FFDF96]">View course</Link>
              <Link href={enrollHref(course.href)} className="inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-bold text-white ring-1 ring-white/30 hover:bg-white/10">Apply</Link>
            </div>
            <Link href={course.href} aria-label={`View ${course.full}`} className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F2CE63] text-[#00153D] sm:hidden">
              <ArrowUpRight size={16} strokeWidth={2.4} className="block" />
            </Link>
          </div>

          <div className="no-scrollbar mt-2 flex snap-x gap-1.5 overflow-x-auto pb-0.5" role="tablist" aria-label="Courses">
            {HERO_COURSES.map((c, i) => {
              const on = i === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pick(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
                  className={`flex min-w-[148px] flex-1 snap-start items-center gap-2 rounded-2xl p-1.5 text-left transition sm:min-w-[190px] sm:gap-2.5 sm:p-2 ${on ? "bg-white text-[#00153D]" : "hover:bg-white/10"}`}
                >
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-xl sm:size-12">
                    <Image src={c.image} alt="" fill sizes="64px" style={{ objectPosition: c.pos }} className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{c.name}</span>
                    <span className={`text-[11px] ${on ? "text-[#2B4775]" : "opacity-75"}`}>{monthsLabel(c.months)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
