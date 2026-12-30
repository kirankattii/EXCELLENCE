"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Globe2 } from "lucide-react";
import { Avatars, Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { HERO_COURSES, monthsLabel } from "@/data/heroOptions";

const CARDS = [
  ...HERO_COURSES.map((c) => ({ kind: "photo" as const, ...c })),
].flatMap((c, i) => {
  const extra = [
    { kind: "stat" as const, id: "s1", big: "100+", small: "countries recognise CTH qualifications", bg: "bg-white text-[#00153D]" },
    null,
    { kind: "tags" as const, id: "s2" },
    null,
    { kind: "stat" as const, id: "s3", big: "40+", small: "years of CTH UK awarding heritage", bg: "bg-[#F2CE63] text-[#00153D]" },
    null,
  ][i];
  return extra ? [c, extra] : [c];
});

export default function Hero1() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const len = CARDS.length;
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % len), 3200);
    return () => clearInterval(t);
  }, [paused, len]);

  return (
    <Shell n={1} className="bg-white p-2 sm:p-3">
      <section className="relative flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#00153D_0%,#0B3A7A_45%,#2F62A8_100%)] pb-16 text-white sm:min-h-[calc(100svh-1.5rem)]">
        <div className="absolute inset-x-0 bottom-0 h-[75%] [mask-image:linear-gradient(to_bottom,transparent,black_45%)]">
          <Photo src="/images/sky-clouds.jpg" sizes="100vw" pos="50% 80%" preload className="hp-zoom" />
          <div className="absolute inset-0 bg-[#0B3A7A]/45 mix-blend-multiply" />
        </div>
        <Nav />
        <div className="relative z-10 mx-auto max-w-4xl px-5 pt-8 text-center sm:pt-10">
          <h1 className="hp-rise text-[clamp(2.3rem,5.2vw,4.6rem)] leading-[1.02] font-medium tracking-[-0.045em]">
            Don&apos;t just learn a skill.
            <span className="block bg-gradient-to-b from-[#FFF1C2] to-[#F2CE63] bg-clip-text pb-2 text-transparent">Build a global career.</span>
          </h1>
          <p className="hp-rise mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg" style={vars({ "--d": ".12s" })}>
            Hands-on culinary, patisserie, bartending and cruise training in Goa, with CTH UK qualifications.
          </p>
          <div className="hp-rise mt-7 flex flex-wrap justify-center gap-3" style={vars({ "--d": ".22s" })}>
            <Cta href="/contact#admissions" kind="glass">Book a campus visit</Cta>
            <Cta href="/courses">Explore our courses</Cta>
          </div>
        </div>

        <div className="relative mt-auto h-[290px] pt-8 [perspective:1100px] sm:h-[320px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          {CARDS.map((c, i) => {
            let o = (i - idx + len) % len;
            if (o > len / 2) o -= len;
            const a = Math.abs(o);
            return (
              <div key={c.id} aria-hidden={a > 3} className="absolute top-10 left-1/2 -ml-[95px] h-[230px] w-[190px] transition-all duration-[900ms] ease-[cubic-bezier(.3,.8,.2,1)] sm:-ml-[105px] sm:h-[250px] sm:w-[210px]"
                style={{ transform: `translateX(${o * 112}%) translateY(${a * a * 7}px) translateZ(${a * a * 28}px) rotateY(${-o * 16}deg) rotateZ(${o * 2}deg)`, opacity: a > 3 ? 0 : 1, zIndex: 10 - a, pointerEvents: a > 3 ? "none" : "auto" }}>
                {c.kind === "photo" && (
                  <Link href={c.href} tabIndex={a > 3 ? -1 : 0} className="flex h-full flex-col rounded-3xl bg-white/90 p-2 text-[#00153D] shadow-2xl backdrop-blur">
                    <span className="relative flex-1 overflow-hidden rounded-2xl"><Photo src={c.image} pos={c.pos} sizes="240px" /></span>
                    <span className="px-2 pt-3 pb-1.5"><span className="block font-bold">{c.name}</span><span className="text-xs text-[#2B4775]">{c.award.replace("CTH ", "")}, {monthsLabel(c.months)}</span></span>
                  </Link>
                )}
                {c.kind === "stat" && (
                  <div className={`flex h-full flex-col justify-between rounded-3xl p-5 shadow-2xl ${c.bg}`}>
                    <Globe2 size={28} strokeWidth={1.5} />
                    <div><p className="text-6xl font-medium tracking-tighter">{c.big}</p><p className="mt-2 text-sm leading-snug">{c.small}</p></div>
                  </div>
                )}
                {c.kind === "tags" && (
                  <div className="flex h-full flex-col justify-between rounded-3xl bg-[#00153D] p-5 shadow-2xl">
                    <p className="text-lg leading-tight font-semibold">Where graduates work</p>
                    <div className="flex flex-wrap gap-1.5">{["Hotels", "Cruise lines", "Resorts", "Restaurants", "Airlines", "Events"].map((t, k) => <span key={t} className={`rounded-full px-2.5 py-1 text-xs ${k === 1 ? "bg-[#F2CE63] text-[#00153D]" : "bg-white/12"}`}>{t}</span>)}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="relative z-10 mt-6 flex items-center justify-center gap-2 px-2 sm:gap-4">
          <button type="button" aria-label="Previous card" onClick={() => setIdx((idx + len - 1) % len)} className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00153D]/70 backdrop-blur hover:bg-[#00153D]"><ChevronLeft size={18} /></button>
          <div className="flex items-center gap-3 rounded-full bg-[#00153D]/70 py-1.5 pr-4 pl-1.5 text-xs sm:pr-5 sm:text-sm backdrop-blur-md"><Avatars ring="ring-[#00153D]" /><span>Join our CTH UK graduates</span></div>
          <button type="button" aria-label="Next card" onClick={() => setIdx((idx + 1) % len)} className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00153D]/70 backdrop-blur hover:bg-[#00153D]"><ChevronRight size={18} /></button>
        </div>
      </section>
    </Shell>
  );
}
