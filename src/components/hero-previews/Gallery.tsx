"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HERO_OPTIONS } from "@/data/heroOptions";
import { HideSiteChrome } from "./kit";
import { jakarta } from "./fonts";

const FILTERS = [["all", "All options"], ["dark", "Navy"], ["light", "Light"]] as const;

export default function Gallery() {
  const [f, setF] = useState<string>("all");
  const list = HERO_OPTIONS.filter((o) => f === "all" || o.tone === f);
  return (
    <main className={`hp flex-grow bg-[#EEF2F9] px-5 py-10 text-[#00153D] sm:px-10 sm:py-14 ${jakarta.className}`}>
      <HideSiteChrome />
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Link href="/" className="flex items-center gap-3 font-bold"><Image src="/logo.png" alt="" width={48} height={48} />Excellence Education Academy</Link>
            <h1 className="mt-6 text-4xl font-bold tracking-[-0.04em] sm:text-6xl">Choose your homepage hero</h1>
            <p className="mt-3 max-w-xl text-[#2B4775]">{HERO_OPTIONS.length} directions in navy and gold. Open any option to try it, then use the arrows in the corner to move between them.</p>
          </div>
          <div className="flex w-fit gap-1 rounded-full bg-white p-1">
            {FILTERS.map(([v, l]) => <button key={v} type="button" aria-pressed={f === v} onClick={() => setF(v)} className={`rounded-full px-5 py-2.5 text-sm font-semibold ${f === v ? "bg-[#00153D] text-white" : "hover:bg-[#EEF2F9]"}`}>{l}</button>)}
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((o) => (
            <Link key={o.n} href={o.href} className="group rounded-3xl bg-white p-2.5 transition-shadow hover:shadow-[0_24px_50px_-20px_rgba(0,21,61,.35)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#D7E2FF]">
                <Image src={o.thumb} alt={`${o.name} preview`} fill sizes="(max-width:640px) 100vw, (max-width:1280px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                {o.n > 8 && <span className="absolute top-3 right-3 rounded-full bg-[#F2CE63] px-3 py-1 text-xs font-bold">New</span>}
              </div>
              <div className="flex items-center gap-3 p-3 pt-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#EEF2F9] text-sm font-bold group-hover:bg-[#F2CE63]">{o.n}</span>
                <div className="flex-1"><h2 className="font-bold">{o.name}</h2><p className="text-sm text-[#2B4775]">{o.summary}</p></div>
                <ArrowUpRight size={20} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
