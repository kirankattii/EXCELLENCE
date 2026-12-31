"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Cta, Photo } from "@/components/hero-previews/kit";
import { bricolage, jakarta } from "@/components/hero-previews/fonts";
import { HERO_COURSES, enrollHref, monthsLabel } from "@/data/heroOptions";
import "@/components/hero-previews/previews.css";

export default function CoursesHero({ page = false }: { page?: boolean }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const course = HERO_COURSES[active];

  const go = (i: number) => {
    const next = (i + HERO_COURSES.length) % HERO_COURSES.length;
    setActive(next);
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: next * el.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <section className={`${jakarta.className} hp flex flex-col bg-[#00122E] text-white ${page ? "pt-24 sm:pt-28 lg:min-h-svh" : "min-h-0 flex-1 pb-16"}`}>
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 sm:px-8">
        <div className="flex flex-col gap-4 py-5 lg:flex-row lg:items-end lg:justify-between lg:gap-5 lg:py-6">
          <div>
            {page && (
              <nav aria-label="Breadcrumb" className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-white/90 ring-1 ring-white/20 lg:mb-4">
                <Link href="/" className="hover:text-[#F2CE63]">Home</Link>
                <ChevronRight size={14} className="text-[#F2CE63]" />
                <span className="text-[#F2CE63]">Courses</span>
              </nav>
            )}
            <h1 className={`${bricolage.className} hp-rise text-[clamp(2.2rem,5.2vw,4.6rem)] leading-[0.95] font-bold tracking-[-0.04em]`}>
              Six ways into <span className="text-[#F2CE63]">hospitality.</span>
            </h1>
          </div>
          <div className="hidden flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex">
            <p className="max-w-xs text-sm text-white/80">Pick a course to open it. Every programme is taught in Goa and awarded by CTH UK.</p>
            {page ? (
              <a href="#courses-catalog" className="inline-flex h-12 items-center rounded-full bg-white/12 px-6 text-sm font-bold text-white ring-1 ring-inset ring-white/30 backdrop-blur-md hover:bg-white/20">All courses</a>
            ) : (
              <Cta href="/courses" kind="glass">All courses</Cta>
            )}
          </div>
        </div>

        <div className={`lg:hidden ${page ? "pb-8" : "pb-4"}`}>
          <p className="text-sm text-white/80">Swipe through the six CTH UK programmes taught in Goa.</p>
          <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Courses">
            {HERO_COURSES.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => go(i)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${i === active ? "bg-[#F2CE63] text-[#00153D]" : "bg-white/10 text-white"}`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="relative mt-4">
            <div
              ref={track}
              className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
              onScroll={(e) => {
                const el = e.currentTarget;
                const i = Math.round(el.scrollLeft / Math.max(el.clientWidth, 1));
                if (i !== active && i >= 0 && i < HERO_COURSES.length) setActive(i);
              }}
            >
              {HERO_COURSES.map((c, i) => (
                <article key={c.id} className="w-full shrink-0 snap-center pr-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#022653]">
                    <Photo src={c.image} alt={c.full} pos={c.pos} sizes="100vw" className={i === active ? "" : "brightness-75"} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#00122E] via-[#00122E]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        <span className="rounded-full bg-[#F2CE63] px-3 py-1.5 text-[#00153D]">{c.award}</span>
                        <span className="rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-md">{monthsLabel(c.months)}</span>
                      </div>
                      <h2 className={`${bricolage.className} mt-3 text-[1.85rem] leading-none font-bold tracking-tight`}>{c.full}</h2>
                      <p className="mt-2 text-sm text-white/85">{c.copy}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <Cta href={c.href}>View course</Cta>
                        <Link href={enrollHref(c.href)} className="text-sm font-semibold underline underline-offset-4">Apply</Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button type="button" aria-label="Previous course" onClick={() => go(active - 1)} className="grid size-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/20">
                <ChevronLeft size={20} />
              </button>
              <p className="text-sm font-semibold text-white/80">{active + 1} / {HERO_COURSES.length}</p>
              <button type="button" aria-label="Next course" onClick={() => go(active + 1)} className="grid size-11 place-items-center rounded-full bg-[#F2CE63] text-[#00153D]">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          {page && (
            <a href="#courses-catalog" className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-white/12 text-sm font-bold text-white ring-1 ring-inset ring-white/30">See the full catalogue</a>
          )}
        </div>

        <div className={`hidden flex-1 flex-col gap-2.5 lg:flex lg:min-h-[480px] lg:flex-row ${page ? "pb-8" : ""}`}>
          {HERO_COURSES.map((c, i) => {
            const on = i === active;
            return (
              <div key={c.id} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} className="relative overflow-hidden rounded-3xl bg-[#022653] transition-[flex-grow] duration-700 ease-[cubic-bezier(.3,.8,.2,1)] lg:basis-0" style={{ flexGrow: on ? 6 : 1 }}>
                <Photo src={c.image} pos={c.pos} sizes="60vw" className={`transition-all duration-700 ${on ? "scale-100" : "scale-110 brightness-50"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00122E] via-[#00122E]/30 to-transparent" />
                {on ? (
                  <div className="hp-rise absolute inset-x-0 bottom-0 p-8 lg:w-[min(560px,44vw)]">
                    <div className="flex flex-wrap gap-2 text-xs font-bold">
                      <span className="rounded-full bg-[#F2CE63] px-3 py-1.5 text-[#00153D]">{c.award}</span>
                      <span className="rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-md">{monthsLabel(c.months)}</span>
                    </div>
                    <h2 className={`${bricolage.className} mt-4 text-5xl leading-none font-bold tracking-tight`}>{c.full}</h2>
                    <p className="mt-3 max-w-md text-white/85">{c.copy}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-5">
                      <Cta href={c.href}>View course</Cta>
                      <Link href={enrollHref(c.href)} className="text-sm font-semibold underline underline-offset-4">Apply for this course</Link>
                    </div>
                  </div>
                ) : (
                  <button type="button" onClick={() => setActive(i)} aria-label={`Show ${c.full}`} className="absolute inset-0 flex flex-col-reverse items-center justify-between py-6">
                    <span className={`${bricolage.className} rotate-180 text-2xl font-semibold whitespace-nowrap [writing-mode:vertical-rl]`}>{c.name}</span>
                    <span className="grid size-9 place-items-center rounded-full bg-white/15 backdrop-blur"><Plus size={18} /></span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">{course.full}</p>
      </div>
    </section>
  );
}
