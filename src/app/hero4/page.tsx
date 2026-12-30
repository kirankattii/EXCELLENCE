"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { bricolage } from "@/components/hero-previews/fonts";
import { HERO_COURSES, enrollHref, monthsLabel } from "@/data/heroOptions";

export default function Hero4() {
  const [active, setActive] = useState(0);
  return (
    <Shell n={4} className="flex min-h-svh flex-col bg-[#00122E] pb-16 text-white">
      <Nav />
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 sm:px-8">
        <div className="flex flex-col gap-5 py-7 lg:flex-row lg:items-end lg:justify-between">
          <h1 className={`${bricolage.className} hp-rise text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] font-bold tracking-[-0.04em]`}>
            Six ways into <span className="text-[#F2CE63]">hospitality.</span>
          </h1>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <p className="max-w-xs text-sm text-white/75">Pick a course to open it. Every programme is taught in Goa and awarded by CTH UK.</p>
            <Cta href="/courses" kind="glass">All courses</Cta>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2.5 lg:min-h-[520px] lg:flex-row">
          {HERO_COURSES.map((c, i) => {
            const on = i === active;
            return (
              <div key={c.id} onPointerEnter={(e) => e.pointerType === "mouse" && window.matchMedia("(min-width: 1024px)").matches && setActive(i)} className={`relative overflow-hidden rounded-3xl bg-[#022653] transition-[flex-grow,height] duration-700 ease-[cubic-bezier(.3,.8,.2,1)] lg:h-auto lg:basis-0 ${on ? "h-[440px]" : "h-16"}`} style={{ flexGrow: on ? 6 : 1 }}>
                <Photo src={c.image} pos={c.pos} sizes="(max-width:1024px) 100vw, 60vw" preload={i === 0} className={`transition-all duration-700 ${on ? "scale-100" : "scale-110 brightness-50"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00122E] via-[#00122E]/30 to-transparent" />
                {on ? (
                  <div className="hp-rise absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:w-[min(560px,44vw)]">
                    <div className="flex flex-wrap gap-2 text-xs font-bold">
                      <span className="rounded-full bg-[#F2CE63] px-3 py-1.5 text-[#00153D]">{c.award}</span>
                      <span className="rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-md">{monthsLabel(c.months)}</span>
                    </div>
                    <h2 className={`${bricolage.className} mt-4 text-3xl leading-none font-bold tracking-tight sm:text-5xl`}>{c.full}</h2>
                    <p className="mt-3 max-w-md text-white/85">{c.copy}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-5">
                      <Cta href={c.href}>View course</Cta>
                      <Link href={enrollHref(c.href)} className="text-sm font-semibold underline underline-offset-4">Apply for this course</Link>
                    </div>
                  </div>
                ) : (
                  <button type="button" onClick={() => setActive(i)} aria-label={`Show ${c.full}`} className="absolute inset-0 flex items-center justify-between px-5 lg:flex-col-reverse lg:px-0 lg:py-6">
                    <span className={`${bricolage.className} text-xl font-semibold whitespace-nowrap lg:rotate-180 lg:text-2xl lg:[writing-mode:vertical-rl]`}>{c.name}</span>
                    <span className="grid size-9 place-items-center rounded-full bg-white/15 backdrop-blur"><Plus size={18} /></span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}
