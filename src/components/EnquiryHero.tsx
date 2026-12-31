"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CakeSlice, Check, ChefHat, ChevronRight, ConciergeBell, Martini, MessageCircle, Ship, Sprout } from "lucide-react";
import { Avatars, Cta, Photo } from "@/components/hero-previews/kit";
import { jakarta } from "@/components/hero-previews/fonts";
import { vars } from "@/components/hero-previews/vars";
import { HERO_COURSES, WHATSAPP, enrollHref, monthsLabel } from "@/data/heroOptions";
import "@/components/hero-previews/previews.css";

const ICONS = [ChefHat, CakeSlice, Ship, Martini, ConciergeBell, Sprout];

export default function EnquiryHero({ page = false }: { page?: boolean }) {
  const [i, setI] = useState(0);
  const c = HERO_COURSES[i];
  const Icon = ICONS[i];
  const applyHref = page ? `${enrollHref(c.href)}#enquiry` : enrollHref(c.href);

  return (
    <section className={`${jakarta.className} hp pb-14 text-[#00153D] ${page ? "bg-[#00153D] pt-24 sm:pt-28" : "bg-[#EEF2F9]"}`}>
      <div className={`mx-auto max-w-4xl px-5 text-center ${page ? "pt-2 text-white" : "pt-7"}`}>
        {page && (
          <nav aria-label="Breadcrumb" className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-white/90 ring-1 ring-white/20">
            <Link href="/" className="hover:text-[#F2CE63]">Home</Link>
            <ChevronRight size={14} className="text-[#F2CE63]" />
            <span className="text-[#F2CE63]">Enquire</span>
          </nav>
        )}
        <div className="hp-rise flex items-center justify-center gap-3 text-left text-sm leading-tight">
          <Avatars ring={page ? "ring-[#00153D]" : "ring-[#EEF2F9]"} />
          <p>Goa&apos;s first CTH UK centre<br /><b className={page ? "text-[#F2CE63]" : "text-[#765A00]"}>Recognised in 100+ countries</b></p>
        </div>
        <h1 className="hp-rise mt-5 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.04] font-bold tracking-[-0.05em]" style={vars({ "--d": ".1s" })}>
          Pick your goal.<br />Find your course
          <span aria-hidden="true" className="ml-3 inline-grid size-[1em] rotate-12 place-items-center rounded-[0.24em] bg-[#F2CE63] align-[-0.12em] text-[#00153D] shadow-[0_12px_24px_-8px_rgba(0,21,61,.4)] ring-4 ring-white">
            <Icon key={i} className="hp-rise size-[0.55em]" strokeWidth={2.2} />
          </span>
        </h1>
        <p className={`hp-rise mx-auto mt-4 max-w-xl sm:text-lg ${page ? "text-white/80" : "text-[#2B4775]"}`} style={vars({ "--d": ".2s" })}>
          Tell us where you want to go. We&apos;ll match you with a hands-on CTH UK programme, then you can send an enquiry.
        </p>
      </div>

      <div className="hp-rise mx-auto mt-7 max-w-6xl px-4 sm:px-8" style={vars({ "--d": ".3s" })}>
        <div className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-30px_rgba(0,21,61,.35)] ring-1 ring-[#00153D]/5 lg:grid-cols-[340px_1fr]">
          <div className="p-4 sm:p-5">
            <p className="px-2 pt-1 pb-3 text-sm font-bold">I want to…</p>
            <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
              {HERO_COURSES.map((o, k) => {
                const I = ICONS[k];
                return (
                  <button key={o.id} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`flex items-center gap-3 rounded-2xl p-2 text-left text-sm font-semibold transition-colors ${k === i ? "bg-[#00153D] text-white" : "hover:bg-[#EEF2F9]"}`}>
                    <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${k === i ? "bg-[#F2CE63] text-[#00153D]" : "bg-[#EEF2F9]"}`}><I size={18} /></span>
                    {o.goal}
                  </button>
                );
              })}
            </div>
          </div>
          <div aria-live="polite" className="grid gap-6 bg-[#FAF9FD] p-4 sm:p-6 md:grid-cols-[1fr_1.1fr] lg:m-3 lg:rounded-[20px]">
            <div className="relative min-h-60 overflow-hidden rounded-2xl">
              <Photo key={c.id} src={c.image} alt={c.full} pos={c.pos} sizes="(max-width:768px) 100vw, 360px" className="hp-zoom" />
              <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold">{c.award}</span>
              <span className="absolute inset-x-3 bottom-3 rounded-xl bg-[#00153D]/75 p-3 text-sm text-white backdrop-blur-md"><span className="block text-xs text-[#FFDF96]">Career path</span><b>{c.role}</b></span>
            </div>
            <div key={c.id} className="hp-rise flex flex-col">
              <h2 className="text-2xl leading-tight font-bold tracking-tight">{c.full}</h2>
              <p className="mt-2 text-sm text-[#2B4775]">{c.copy}</p>
              <ul className="mt-4 space-y-2 text-sm font-medium">
                {c.skills.map((s) => <li key={s} className="flex items-center gap-2"><Check size={16} className="rounded-full bg-[#F2CE63] p-0.5" strokeWidth={3} />{s}</li>)}
              </ul>
              <dl className="mt-5 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-[#EEF2F9] p-3"><dt className="text-xs text-[#2B4775]">Duration</dt><dd className="font-bold">{monthsLabel(c.months)}</dd></div>
                <div className="rounded-xl bg-[#EEF2F9] p-3"><dt className="text-xs text-[#2B4775]">Eligibility</dt><dd className="font-bold">{c.entry}</dd></div>
              </dl>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <Cta href={applyHref} kind="navy" square>{page ? "Enquire now" : "Apply now"}</Cta>
                <Cta href={c.href} kind="outline" square>Details</Cta>
              </div>
            </div>
          </div>
        </div>
        <div className={`mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm ${page ? "text-white/80" : "text-[#2B4775]"}`}>
          <span className="flex items-center gap-3">Awarded by <Image src={page ? "/cth-logo2-white.png" : "/cth-logo2.png"} alt="CTH UK" width={220} height={66} className="h-7 w-auto" /></span>
          <span className={`hidden h-5 w-px sm:block ${page ? "bg-white/25" : "bg-[#00153D]/20"}`} />
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className={`flex items-center gap-2 font-semibold hover:underline ${page ? "text-white" : "text-[#00153D]"}`}><MessageCircle size={16} /> Ask an advisor on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
