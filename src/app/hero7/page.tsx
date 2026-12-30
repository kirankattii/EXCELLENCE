import Link from "next/link";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { bodoni } from "@/components/hero-previews/fonts";
import { HERO_COURSES, VISIT } from "@/data/heroOptions";

const ARCHES = [
  { c: HERO_COURSES[3], img: "/images/heroes/mixology-pour.jpg", cls: "hidden lg:block lg:mt-28" },
  { c: HERO_COURSES[1], img: "/images/heroes/atelier-chef.jpg", cls: "lg:-mt-6" },
  { c: HERO_COURSES[4], img: HERO_COURSES[4].image, cls: "mt-16 lg:mt-16" },
];

export default function Hero7() {
  return (
    <Shell n={7} className="flex min-h-svh flex-col bg-[radial-gradient(ellipse_at_75%_40%,#10305D,#00153D_55%,#00122E)] text-white">
      <Nav variant="line" />
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="hp-rise flex items-center gap-4 text-xs font-semibold tracking-[0.25em] text-[#F2CE63] uppercase"><span className="h-px w-10 bg-[#F2CE63]" />Est. 2025 in Goa</p>
          <h1 className={`${bodoni.className} hp-rise mt-6 text-[clamp(3rem,5.6vw,5.6rem)] leading-[1.02] tracking-[-0.02em]`} style={vars({ "--d": ".1s" })}>
            The art of <em className="text-[#F2CE63]">hospitality,</em> mastered.
          </h1>
          <p className="hp-rise mt-6 max-w-md leading-relaxed text-white/75" style={vars({ "--d": ".2s" })}>Excellence Education Academy prepares chefs, pâtissiers, bartenders and hosts for the world&apos;s finest hotels, restaurants and cruise lines.</p>
          <div className="hp-rise mt-8 flex flex-wrap gap-3" style={vars({ "--d": ".3s" })}>
            <Cta href="/courses" square>Discover courses</Cta>
            <Cta href={VISIT} kind="glass" square>Arrange a visit</Cta>
          </div>
          <dl className="hp-rise mt-10 grid max-w-lg grid-cols-3 divide-x divide-[#F2CE63]/30 border-t border-[#F2CE63]/30 pt-6" style={vars({ "--d": ".4s" })}>
            {[["40+", "Years of CTH UK"], ["100+", "Countries"], ["100%", "Placement support"]].map(([a, b]) => (
              <div key={b} className="flex flex-col-reverse px-4 first:pl-0"><dt className="mt-1 text-xs text-white/65">{b}</dt><dd className={`${bodoni.className} text-3xl text-[#FFDF96] [font-optical-sizing:none] [font-variation-settings:"opsz"_14] font-medium sm:text-4xl`}>{a}</dd></div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:grid-cols-3">
          {ARCHES.map((a, i) => (
            <Link key={a.c.id} href={a.c.href} className={`group block ${a.cls}`}>
              <div className="hp-wipe rounded-t-full border border-[#F2CE63]/50 p-2" style={vars({ "--d": `${0.15 * i}s` })}>
                <div className="relative aspect-[3/5] overflow-hidden rounded-t-full lg:aspect-[9/17]">
                  <Photo src={a.img} alt={a.c.full} pos={a.c.pos} sizes="(max-width:1024px) 50vw, 20vw" preload={i === 1} className="transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00122E]/70 to-transparent to-50%" />
                </div>
              </div>
              <p className={`${bodoni.className} mt-4 text-center text-xl italic group-hover:text-[#F2CE63]`}>{a.c.name}</p>
            </Link>
          ))}
        </div>
      </div>
      <div className="mx-auto mb-16 flex w-full max-w-[1500px] flex-wrap justify-center gap-x-8 gap-y-2 px-5 text-sm text-white/70 sm:px-8 lg:justify-between">
        {HERO_COURSES.map((c) => <Link key={c.id} href={c.href} className="hover:text-[#F2CE63]">{c.name}</Link>)}
      </div>
    </Shell>
  );
}
