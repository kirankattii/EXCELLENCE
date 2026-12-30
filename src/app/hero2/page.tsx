import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { instrument } from "@/components/hero-previews/fonts";
import { HERO_COURSES, monthsLabel } from "@/data/heroOptions";

export default function Hero2() {
  return (
    <Shell n={2} className="flex min-h-svh flex-col bg-[#00153D] text-white">
      <div className="hp-zoom absolute inset-0">
        <Photo src="/images/london-cth-mobile-bg.jpg" sizes="100vw" className="md:hidden" />
        <Photo src="/images/london-cth-bg.jpg" alt="Westminster and Tower Bridge at dusk" sizes="100vw" pos="50% 30%" preload className="hidden md:block" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,21,61,.75)_0%,rgba(0,21,61,.25)_40%,rgba(0,21,61,.35)_60%,#00122E_100%)]" />
      <Nav variant="pill" />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 pt-12 pb-40 text-center lg:pt-10 lg:pb-0">
        <p className="hp-rise rounded-full bg-white/10 px-4 py-1.5 text-sm ring-1 ring-white/25 backdrop-blur-md">Goa&apos;s first CTH UK centre</p>
        <h1 className={`${instrument.className} hp-rise mt-5 text-[clamp(3.6rem,7.4vw,7rem)] leading-[0.88]`} style={vars({ "--d": ".1s" })}>
          British standards,<br /><em className="text-[#F2CE63]">global careers.</em>
        </h1>
        <p className="hp-rise mt-5 max-w-lg text-base text-white/90 sm:text-lg" style={vars({ "--d": ".2s" })}>Train in Alto Porvorim and graduate with an Ofqual-regulated qualification recognised in 100+ countries.</p>
        <div className="hp-rise mt-7 flex flex-wrap justify-center gap-3" style={vars({ "--d": ".3s" })}>
          <Cta href="/courses">Explore our courses</Cta>
          <Cta href="/contact#admissions" kind="glass">Book a campus visit</Cta>
        </div>
      </div>
      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1500px] px-4 pt-12 pb-16 sm:px-8">
        <div className="hp-rise no-scrollbar flex snap-x gap-2 overflow-x-auto rounded-3xl bg-white/10 p-2 ring-1 ring-white/20 backdrop-blur-xl" style={vars({ "--d": ".45s" })}>
          {HERO_COURSES.slice(0, 5).map((c) => (
            <Link key={c.id} href={c.href} className="group flex min-w-[230px] flex-1 snap-start items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-white hover:text-[#00153D]">
              <span className="relative size-16 shrink-0 overflow-hidden rounded-xl"><Photo src={c.image} pos={c.pos} sizes="120px" /></span>
              <span className="flex-1"><span className="block font-semibold">{c.name}</span><span className="text-xs opacity-75">{monthsLabel(c.months)}</span></span>
              <ArrowUpRight size={18} className="mr-2 text-[#F2CE63] transition-transform group-hover:rotate-45 group-hover:text-[#00153D]" />
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}
