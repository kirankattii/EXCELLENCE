"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { HERO_COURSES, VISIT, enrollHref, monthsLabel } from "@/data/heroOptions";

export default function Hero11() {
  const [i, setI] = useState(2);
  const c = HERO_COURSES[i];
  return (
    <Shell n={11} className="flex min-h-svh flex-col bg-[radial-gradient(circle_at_70%_50%,#10305D_0%,#00153D_40%,#00122E_75%)] text-white">
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(#fff_1px,transparent_1.5px)] [background-size:46px_46px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <Nav />
      <div className="relative mx-auto grid w-full max-w-[1500px] flex-1 items-center gap-6 px-5 py-8 pb-20 sm:px-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h1 className="hp-rise text-[clamp(2.7rem,5.2vw,5rem)] leading-[1] font-semibold tracking-[-0.05em]">One campus in Goa. <span className="text-[#F2CE63]">100+ countries</span> ahead.</h1>
          <p className="hp-rise mt-5 max-w-md text-lg text-white/75" style={vars({ "--d": ".1s" })}>Earn an Ofqual-regulated CTH UK qualification. Pick a course in orbit to see where it leads.</p>
          <div className="hp-rise mt-7 flex flex-wrap gap-3" style={vars({ "--d": ".2s" })}><Cta href="/courses">Explore courses</Cta><Cta href={VISIT} kind="glass">Book a campus visit</Cta></div>
          <div aria-live="polite" className="mt-9 max-w-lg rounded-3xl bg-white/[0.07] p-3 ring-1 ring-white/15 backdrop-blur-xl">
            <div key={c.id} className="hp-rise flex gap-4">
              <div className="relative w-28 shrink-0 overflow-hidden rounded-2xl sm:w-36"><Photo src={c.image} pos={c.pos} sizes="200px" /></div>
              <div className="py-1 pr-2">
                <p className="text-xs font-semibold text-[#F2CE63]">{c.award} · {monthsLabel(c.months)}</p>
                <h2 className="mt-1 text-lg leading-tight font-bold">{c.full}</h2>
                <p className="mt-1.5 text-sm text-white/70">{c.copy}</p>
                <div className="mt-3 flex gap-4 text-sm font-bold">
                  <Link href={c.href} className="text-[#F2CE63] hover:underline">View course</Link>
                  <Link href={enrollHref(c.href)} className="hover:underline">Apply</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hp-pause relative mx-auto my-4 aspect-square w-[86%] sm:w-full max-w-[min(680px,82svh)]">
          <div className="absolute inset-[8%] rounded-full border border-dashed border-[#F2CE63]/40" />
          <div className="absolute inset-[22%] rounded-full border border-white/15" />
          <div className="absolute inset-[24%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#2B4775,#022653_60%,#00122E)] shadow-[0_0_120px_20px_rgba(80,130,220,.35)]" />
          <Image src="/images/globe-dotted-clean.png" alt="" width={700} height={700} preload className="hp-float absolute inset-[20%] size-[60%]" />
          <div className="hp-spin absolute inset-0" style={vars({ "--dur": "80s" })}>
            {HERO_COURSES.map((o, k) => {
              const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
              const on = k === i;
              return (
                <div key={o.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(50 + 42 * Math.cos(a)).toFixed(2)}%`, top: `${(50 + 42 * Math.sin(a)).toFixed(2)}%` }}>
                  <button type="button" aria-pressed={on} aria-label={o.full} onClick={() => setI(k)} className="hp-unspin relative block" style={vars({ "--dur": "80s" })}>
                    <span className={`relative block size-16 overflow-hidden rounded-full ring-4 transition-transform duration-300 sm:size-24 ${on ? "scale-115 ring-[#F2CE63]" : "ring-white/25 hover:scale-110"}`}><Photo src={o.image} pos={o.pos} sizes="160px" /></span>
                    <span className={`absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-full px-2.5 py-1 text-[11px] font-bold whitespace-nowrap sm:text-xs ${on ? "bg-[#F2CE63] text-[#00153D]" : "bg-[#00122E]/80"}`}>{o.name}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Shell>
  );
}
