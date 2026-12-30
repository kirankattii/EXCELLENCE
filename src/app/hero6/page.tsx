"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Quote } from "lucide-react";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { CAMPUS, GRADUATES, HERO_COURSES, VISIT, monthsLabel } from "@/data/heroOptions";

const tile = "hp-rise relative overflow-hidden rounded-[28px]";

export default function Hero6() {
  const [g, setG] = useState(3);
  const grad = GRADUATES[g];
  return (
    <Shell n={6} className="min-h-svh bg-[#EEF2F9] pb-16 text-[#00153D]">
      <Nav tone="light" variant="pill" className="!max-w-[1400px]" />
      <div className="mx-auto grid max-w-[1400px] gap-3 px-4 pt-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:h-[calc(100svh-140px)] lg:min-h-[700px] lg:grid-rows-[repeat(4,minmax(min-content,1fr))]">
        <div className={`${tile} flex flex-col justify-between gap-8 bg-[#00153D] p-7 text-white sm:col-span-2 sm:p-10 lg:col-span-7 lg:row-span-3`}>
          <Image src="/images/globe-dotted-clean.png" alt="" width={600} height={600} className="hp-spin pointer-events-none absolute -right-40 -bottom-40 w-[520px] opacity-15" style={vars({ "--dur": "120s" })} />
          <p className="relative flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"><MapPin size={15} className="text-[#F2CE63]" /> Goa&apos;s first CTH UK centre</p>
          <div className="relative">
            <h1 className="text-[clamp(2.6rem,5vw,4.75rem)] leading-[1] font-semibold tracking-[-0.05em]">Don&apos;t just learn a skill. <span className="text-[#F2CE63]">Build a global career.</span></h1>
            <p className="mt-5 max-w-lg text-white/75 sm:text-lg">Practical culinary, patisserie, bartending and cruise programmes from 1 to 6 months.</p>
          </div>
          <div className="relative flex flex-wrap gap-3"><Cta href="/courses">Explore our courses</Cta><Cta href={VISIT} kind="glass">Book a campus visit</Cta></div>
        </div>

        <Link href="/gallery" className={`${tile} group min-h-[320px] text-white lg:col-span-3 lg:row-span-2`} style={vars({ "--d": ".1s" })}>
          <Photo src={CAMPUS.graduates} alt="Patisserie students with a finished cake" pos="50% 30%" preload sizes="(max-width:1024px) 100vw, 25vw" className="transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#00122E]/90 via-transparent to-transparent" />
          <p className="absolute right-16 bottom-5 left-5 text-xl leading-tight font-semibold">Learn by doing. Lead with confidence.</p>
          <span className="absolute right-4 bottom-5 grid size-10 place-items-center rounded-full bg-[#F2CE63] text-[#00153D]"><ArrowUpRight size={18} /></span>
        </Link>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:grid-rows-2 lg:col-span-2 lg:row-span-2">
          <div className={`${tile} flex flex-col justify-between gap-6 bg-[#F2CE63] p-5`} style={vars({ "--d": ".15s" })}><p className="text-sm font-semibold">Countries recognise CTH</p><p className="text-5xl font-semibold tracking-tighter">100+</p></div>
          <div className={`${tile} flex flex-col justify-between gap-6 bg-white p-5`} style={vars({ "--d": ".2s" })}><p className="text-sm font-semibold text-[#2B4775]">Placement assistance</p><p className="text-5xl font-semibold tracking-tighter">100%</p></div>
        </div>

        <figure className={`${tile} flex flex-col justify-between gap-3 bg-white p-4 sm:col-span-2 lg:col-span-5`} style={vars({ "--d": ".25s" })}>
          <blockquote key={g} className="hp-rise text-[13px] leading-snug font-medium"><Quote size={18} className="mr-2 inline text-[#DAB040]" fill="currentColor" />{grad.quote}</blockquote>
          <figcaption className="flex items-center gap-3">
            <span className="relative size-10 overflow-hidden rounded-full"><Photo src={grad.face} sizes="60px" /></span>
            <span className="flex-1 text-sm"><b className="block">{grad.name}</b><span className="text-xs text-[#2B4775]">{grad.course} graduate</span></span>
            <button type="button" aria-label="Next graduate quote" onClick={() => setG((g + 1) % GRADUATES.length)} className="grid size-10 place-items-center rounded-full bg-[#EEF2F9] hover:bg-[#D7E2FF]"><ArrowRight size={18} /></button>
          </figcaption>
        </figure>

        <div className={`${tile} flex items-center gap-4 bg-[#D7E2FF] p-5 sm:col-span-2 lg:col-span-4`} style={vars({ "--d": ".3s" })}>
          <div className="relative h-28 w-20 shrink-0 -rotate-6 overflow-hidden rounded-md shadow-lg"><Photo src="/certificates/suzana_john_framed_certificate.jpeg" alt="Framed CTH certificate" sizes="100px" /></div>
          <div><Image src="/cth-logo2.png" alt="CTH UK" width={220} height={66} className="h-9 w-auto" /><p className="mt-2 text-sm font-medium">Ofqual-regulated UK qualifications, taught in Alto Porvorim.</p></div>
        </div>

        <div className={`${tile} grid grid-cols-2 gap-2 bg-white p-2 sm:col-span-2 sm:grid-cols-4 lg:col-span-8`} style={vars({ "--d": ".35s" })}>
          {HERO_COURSES.slice(0, 4).map((c) => (
            <Link key={c.id} href={c.href} className="group relative flex min-h-36 lg:min-h-0 items-end overflow-hidden rounded-[22px] p-4 text-white">
              <Photo src={c.image} pos={c.pos} sizes="(max-width:640px) 50vw, 20vw" className="transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#00122E] to-transparent" />
              <span className="relative"><b className="block">{c.name}</b><span className="text-xs text-[#FFDF96]">{monthsLabel(c.months)}</span></span>
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}
