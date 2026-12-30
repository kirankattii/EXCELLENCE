"use client";

import { useState } from "react";
import Link from "next/link";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { bodoni, caveat } from "@/components/hero-previews/fonts";
import { HERO_COURSES, VISIT, enrollHref, monthsLabel } from "@/data/heroOptions";

const COURSES_ORDER = [5, 0, 1, 4, 3, 2].map((i) => HERO_COURSES[i]);
const COURSES_LABEL = ["To begin", "From the kitchen", "Something sweet", "At the table", "From the bar", "Out at sea"];

export default function Hero12() {
  const [i, setI] = useState(1);
  const c = COURSES_ORDER[i];
  return (
    <Shell n={12} className="min-h-svh bg-[#FFF8E6] pb-16 text-[#00153D]">
      <Nav tone="light" variant="line" />
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-5 pt-8 lg:gap-12 sm:px-8 lg:grid-cols-[1fr_1.05fr]">
        <div className="text-center lg:text-left">
          <p className={`${caveat.className} hp-rise text-3xl font-semibold text-[#765A00]`}>Today&apos;s menu, served in Goa</p>
          <h1 className={`${bodoni.className} hp-rise mt-2 text-[clamp(3rem,6vw,5.8rem)] leading-[1] tracking-[-0.03em]`} style={vars({ "--d": ".1s" })}>A taste of your <em>global career.</em></h1>
          <div className="mt-10 hidden items-center gap-8 text-left lg:flex">
            <div className="relative aspect-square w-64 shrink-0 rounded-full bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,21,61,.4)] ring-1 ring-[#DAB040]/40 xl:w-80">
              <div className="relative size-full overflow-hidden rounded-full shadow-inner ring-8 ring-[#EEF2F9]">
                <Photo key={c.id} src={c.image} alt={c.full} pos={c.pos} sizes="500px" preload className="hp-zoom" />
              </div>
              <span className="absolute -right-2 bottom-4 grid size-24 rotate-12 place-items-center rounded-full bg-[#00153D] p-3 text-center text-xs leading-tight font-semibold text-[#F2CE63]">{c.award}</span>
            </div>
            <div key={c.id} aria-live="polite" className="hp-rise">
              <p className="text-sm text-[#2B4775]">Leads to</p>
              <p className={`${bodoni.className} text-2xl [font-optical-sizing:none] [font-variation-settings:"opsz"_20]`}>{c.role}</p>
              <p className="mt-3 text-sm text-[#2B4775]">Entry: {c.entry}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start"><Cta href={enrollHref(c.href)} kind="navy">Apply</Cta><Cta href={c.href} kind="outline">Details</Cta></div>
            </div>
          </div>
        </div>

        <div className="hp-rise bg-white p-2 shadow-[0_30px_70px_-30px_rgba(0,21,61,.4)] lg:rotate-1" style={vars({ "--d": ".2s" })}>
          <div className="border border-[#DAB040] px-4 py-7 outline outline-1 -outline-offset-[6px] outline-[#DAB040]/50 sm:px-10">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.3em] text-[#765A00] uppercase">Excellence Education Academy</p>
              <h2 className={`${bodoni.className} mt-2 text-4xl italic`}>The Career Menu</h2>
              <p className="mt-2 text-xs text-[#2B4775]">Six CTH UK courses · Recognised in 100+ countries</p>
            </div>
            <ul className="mt-5">
              {COURSES_ORDER.map((o, k) => (
                <li key={o.id} className={k === i ? "rounded-md bg-[#FFDF96]/60 lg:bg-transparent" : ""}>
                  <button type="button" aria-pressed={k === i} onClick={() => setI(k)} onPointerEnter={(e) => e.pointerType === "mouse" && setI(k)} className={`block w-full rounded-md px-3 py-2 text-left transition-colors ${k === i ? "bg-[#FFDF96]/60" : ""}`}>
                    <span className="flex items-baseline gap-2">
                      <span className={`${bodoni.className} text-lg font-semibold [font-optical-sizing:none] [font-variation-settings:"opsz"_20] sm:text-xl`}>{o.name}</span>
                      <span className={`${caveat.className} hidden text-lg text-[#765A00] sm:inline`}>{COURSES_LABEL[k].toLowerCase()}</span>
                      <span className="flex-1 border-b-2 border-dotted border-[#00153D]/25" />
                      <span className="text-sm font-bold whitespace-nowrap">{monthsLabel(o.months)}</span>
                    </span>
                    <span className="mt-0.5 block text-sm text-[#2B4775]">{o.copy}</span>
                  </button>
                  {k === i && (
                    <div className="hp-rise flex items-center gap-4 px-3 pb-4 lg:hidden">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-full ring-4 ring-white"><Photo src={o.image} pos={o.pos} sizes="160px" /></div>
                      <div className="text-sm"><p className="font-semibold">{o.award}</p><p className="text-[#2B4775]">{o.role}</p>
                        <p className="mt-2 flex gap-4 font-bold underline underline-offset-4"><Link href={enrollHref(o.href)}>Apply</Link><Link href={o.href}>Details</Link></p></div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#DAB040]/50 pt-4 text-center text-sm">
              <Link href={VISIT} className="font-bold underline underline-offset-4">Reserve a campus visit</Link> <span className="text-[#2B4775]">· Mon–Sat, 10 am–5 pm</span>
            </p>
          </div>
        </div>
      </div>
    </Shell>
  );
}
