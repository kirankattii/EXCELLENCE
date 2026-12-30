"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Ship } from "lucide-react";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { instrument } from "@/components/hero-previews/fonts";
import { HERO_COURSES, VISIT, enrollHref, monthsLabel } from "@/data/heroOptions";

const ORDER = [2, 0, 1, 3, 4, 5].map((i) => HERO_COURSES[i]);

export default function Hero5() {
  const [i, setI] = useState(0);
  const c = ORDER[i];
  return (
    <Shell n={5} className="flex min-h-svh flex-col bg-[linear-gradient(180deg,#00122E_0%,#022653_50%,#1D4C8C_70%,#022653_76%,#00122E_100%)] text-white">
      <div className="absolute inset-x-0 top-[20%] h-[52%] opacity-40 mix-blend-soft-light [mask-image:linear-gradient(to_bottom,transparent,black_60%)]"><Photo src="/images/sky-clouds.jpg" sizes="100vw" pos="50% 90%" /></div>
      <div className="absolute top-[72%] left-[10%] h-40 w-[60%] bg-[radial-gradient(ellipse_at_top,rgba(242,206,99,.35),transparent_65%)]" />
      <Nav />
      <div className="relative mx-auto grid grid-cols-1 w-full max-w-[1500px] flex-1 items-center gap-10 px-5 pt-8 pb-20 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="min-w-0">
          <h1 className="hp-rise text-[clamp(2.8rem,5.6vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.05em]">
            Your career <span className={`${instrument.className} block text-[1.15em] font-normal tracking-[-0.02em] text-[#F2CE63] italic`}>boards in Goa.</span>
          </h1>
          <p className="hp-rise mt-5 max-w-md text-lg text-white/80" style={vars({ "--d": ".1s" })}>Train for hotels, restaurants and cruise lines worldwide with a CTH UK qualification.</p>
          <div className="hp-rise mt-7 flex flex-wrap gap-3" style={vars({ "--d": ".2s" })}>
            <Cta href="/courses">Explore courses</Cta>
            <Cta href={VISIT} kind="glass">Book a campus visit</Cta>
          </div>
          <div className="hp-float relative -mx-5 mt-4 aspect-[16/9] lg:aspect-[16/7] lg:-mx-10 lg:-mb-10 lg:w-[115%]">
            <Image src="/images/cruise-ship-hero.png" alt="Cruise liner at sea" fill preload sizes="(max-width:1024px) 110vw, 60vw" className="object-contain [mask-image:radial-gradient(ellipse_50%_60%_at_50%_40%,black_80%,transparent)] lg:scale-125" />
          </div>
        </div>

        <div className="hp-rise mx-auto w-full max-w-[500px]" style={vars({ "--d": ".3s" })}>
          <p className="mb-3 text-sm font-semibold text-white/80">Choose your destination course</p>
          <div className="mb-5 flex flex-wrap gap-2">
            {ORDER.map((o, k) => (
              <button key={o.id} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${k === i ? "bg-[#F2CE63] text-[#00153D]" : "bg-white/10 hover:bg-white/20"}`}>{o.name}</button>
            ))}
          </div>
          <div className="drop-shadow-[0_30px_40px_rgba(0,0,0,.45)] lg:rotate-2">
            <div className="hp-notch rounded-3xl bg-white text-[#00153D]" style={vars({ "--cut": "calc(100% - 150px)", "--r": "16px" })}>
              <div className="flex items-center justify-between bg-[#F2CE63] px-6 py-3 text-sm font-extrabold"><span className="flex items-center gap-2"><Ship size={18} /> Boarding pass</span><span>{c.award}</span></div>
              <div className="p-6">
                <div className="flex items-center gap-4">
                  <div><p className="text-3xl font-extrabold tracking-tight sm:text-4xl">GOA</p><p className="text-xs text-[#2B4775]">Alto Porvorim</p></div>
                  <svg viewBox="0 0 120 30" className="flex-1 text-[#DAB040]" fill="none" aria-hidden="true"><path d="M4 24 Q60 -6 116 24" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" className="hp-dash" /></svg>
                  <div className="text-right"><p className="text-3xl font-extrabold tracking-tight sm:text-4xl">WORLD</p><p className="text-xs text-[#2B4775]">100+ countries</p></div>
                </div>
                <div key={c.id} className="hp-rise mt-5 flex gap-4">
                  <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl"><Photo src={c.image} pos={c.pos} sizes="120px" /></div>
                  <div><h2 className="text-lg leading-tight font-bold">{c.full}</h2><p className="mt-1.5 text-sm text-[#2B4775]">{c.copy}</p></div>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
                  {[["Duration", monthsLabel(c.months)], ["Entry", c.entry], ["Career", c.role]].map(([k, v]) => <div key={k}><dt className="text-xs text-[#2B4775]">{k}</dt><dd className="font-bold">{v}</dd></div>)}
                </dl>
              </div>
              <div className="flex h-[150px] flex-col justify-center gap-4 border-t-2 border-dashed border-[#D7E2FF] px-6">
                <div className="h-8 opacity-80 [background:repeating-linear-gradient(90deg,#00153D_0_2px,transparent_2px_5px,#00153D_5px_9px,transparent_9px_11px,#00153D_11px_12px,transparent_12px_16px)]" />
                <div className="flex items-center justify-between gap-3">
                  <Link href={c.href} className="text-sm font-bold underline underline-offset-4">View course</Link>
                  <Cta href={enrollHref(c.href)} kind="navy">Apply now</Cta>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
