import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Avatars, Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { bricolage } from "@/components/hero-previews/fonts";
import { CAMPUS, HERO_COURSES, VISIT, monthsLabel } from "@/data/heroOptions";

function Pill({ src, pos, d }: { src: string; pos?: string; d: string }) {
  return (
    <span aria-hidden="true" className="hp-rise relative mx-[0.02em] inline-block h-[0.78em] w-[1.7em] overflow-hidden rounded-full align-[-0.04em] transition-[width] duration-500 hover:w-[2.3em]" style={vars({ "--d": d })}>
      <Photo src={src} pos={pos} sizes="320px" preload />
    </span>
  );
}

export default function Hero8() {
  return (
    <Shell n={8} className="flex min-h-svh flex-col bg-white text-[#00153D]">
      <Nav tone="light" variant="line" />
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between gap-10 px-5 pt-10 sm:px-8">
        <h1 className={`${bricolage.className} text-[clamp(3.3rem,10.4vw,11rem)] leading-[1] font-semibold tracking-[-0.055em]`}>
          <span className="block">Cook{" "}<Pill src="/images/blogs/french-patisserie-croissants.jpg" d=".1s" />{" "}bake</span>
          <span className="block lg:pl-[12vw]"><Pill src={HERO_COURSES[3].image} pos="55% 70%" d=".25s" />{" "}pour{" "}<Pill src={CAMPUS.garnish} pos="50% 70%" d=".35s" /></span>
          <span className="block">&amp; go <span className="relative inline-block"><span className="absolute inset-x-[-0.06em] bottom-[0.08em] -z-0 h-[0.38em] -rotate-1 bg-[#F2CE63]" /><span className="relative">global.</span></span></span>
        </h1>
        <div className="grid gap-8 border-t border-[#00153D]/15 pt-8 lg:grid-cols-[1.2fr_1fr_1fr] lg:items-end">
          <p className="max-w-md text-lg leading-snug text-[#2B4775]">Goa&apos;s first CTH UK centre. Learn in a real commercial kitchen and leave with a qualification recognised in 100+ countries.</p>
          <div className="flex flex-wrap gap-3"><Cta href="/courses" kind="navy">Explore courses</Cta><Cta href={VISIT} kind="outline">Visit campus</Cta></div>
          <div className="flex items-center gap-3 text-sm font-semibold lg:justify-end"><Avatars /><span>Join our<br />CTH graduates</span></div>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-2 bg-[#00153D] pb-14 text-white sm:grid-cols-3 lg:grid-cols-6">
        {HERO_COURSES.map((c) => (
          <Link key={c.id} href={c.href} className="group relative flex items-center justify-between overflow-hidden border-r border-b border-white/10 px-5 py-5 transition-colors hover:bg-[#F2CE63] hover:text-[#00153D]">
            <span><span className="block font-semibold">{c.name}</span><span className="text-xs opacity-70">{monthsLabel(c.months)}</span></span>
            <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
          </Link>
        ))}
      </div>
    </Shell>
  );
}
