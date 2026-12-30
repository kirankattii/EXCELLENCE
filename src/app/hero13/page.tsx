import Link from "next/link";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { bricolage, caveat } from "@/components/hero-previews/fonts";
import { CAMPUS, GRADUATES, VISIT } from "@/data/heroOptions";

const STEPS = [
  { t: "Start learning", img: CAMPUS.kitchen, href: "/courses", pos: "50% 40%", cls: "lg:left-[2%] lg:top-[30%] -rotate-6", w: "lg:w-52" },
  { t: "Train with mentors", img: CAMPUS.mentor, href: "/about", pos: "50% 30%", cls: "lg:left-[22%] lg:top-[4%] rotate-3", w: "lg:w-60" },
  { t: "Master the craft", img: CAMPUS.garnish, href: "/gallery", pos: "50% 50%", cls: "lg:left-[43%] lg:top-[22%] -rotate-2", w: "lg:w-56" },
  { t: "Get certified", img: GRADUATES[3].image, href: "/about", pos: "50% 40%", cls: "lg:left-[63%] lg:top-0 rotate-4", w: "lg:w-56" },
  { t: "Begin your career", img: "/images/placement-interview.jpg", href: "/enroll", pos: "60% 50%", cls: "lg:right-[2%] lg:top-[28%] -rotate-4", w: "lg:w-52" },
];
const PATH = "M-50 300 C 150 380, 250 120, 450 150 S 700 320, 850 220 S 1050 80, 1200 200 S 1400 300, 1500 180";

export default function Hero13() {
  return (
    <Shell n={13} className="flex min-h-svh flex-col bg-[#EEF2F9] text-[#00153D]">
      <Nav tone="light" />
      <div className="mx-auto max-w-4xl px-5 pt-8 text-center">
        <h1 className={`${bricolage.className} hp-rise text-[clamp(2.7rem,5.4vw,5rem)] leading-[1] font-bold tracking-[-0.045em]`}>
          From first lesson to a{" "}
          <span className="relative inline-block whitespace-nowrap text-[#10305D]">
            global career
            <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-4 w-full" fill="none" aria-hidden="true"><path d="M3 14 C 80 2, 200 2, 297 10" pathLength={1} stroke="#DAB040" strokeWidth="7" strokeLinecap="round" className="hp-draw" /></svg>
          </span>
        </h1>
        <p className="hp-rise mx-auto mt-6 max-w-xl text-[#2B4775] sm:text-lg" style={vars({ "--d": ".1s" })}>Follow the path at Goa&apos;s first CTH UK centre, with 100% placement assistance at the finish.</p>
        <div className="hp-rise mt-6 flex flex-wrap justify-center gap-3" style={vars({ "--d": ".2s" })}><Cta href="/courses" kind="navy">Start your path</Cta><Cta href={VISIT} kind="outline">Visit campus</Cta></div>
      </div>
      <div className="relative mx-auto mt-10 mb-20 w-full max-w-[1500px] lg:mt-auto lg:mb-10 lg:h-[420px]">
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="absolute inset-0 hidden size-full overflow-visible lg:block" fill="none" aria-hidden="true">
          <path d={PATH} pathLength={1} stroke="#F2CE63" strokeWidth="46" strokeLinecap="round" className="hp-draw" />
          <path d={PATH} stroke="#00153D" strokeWidth="2.5" strokeDasharray="12 12" className="hp-dash" />
        </svg>
        <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 rounded-full bg-[#F2CE63] lg:hidden" />
        <ol className="relative grid grid-cols-2 gap-x-5 gap-y-8 px-5 sm:grid-cols-3 lg:block lg:h-full lg:p-0">
          {STEPS.map((s, k) => (
            <li key={s.t} className={`hp-rise lg:absolute ${s.w} ${s.cls}`} style={vars({ "--d": `${0.3 + k * 0.15}s` })}>
              <Link href={s.href} className="block rounded-2xl bg-white p-2 shadow-[0_20px_40px_-15px_rgba(0,21,61,.35)] transition-transform duration-300 hover:-translate-y-2 hover:scale-105">
                <span className="relative block aspect-[4/4.2] overflow-hidden rounded-xl"><Photo src={s.img} pos={s.pos} sizes="(max-width:1024px) 50vw, 300px" preload={k < 3} /></span>
                <span className="flex items-center gap-2 px-1 pt-2 pb-1">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#00153D] text-xs font-bold text-[#F2CE63]">{k + 1}</span>
                  <span className={`${caveat.className} text-xl leading-none font-bold sm:text-2xl`}>{s.t}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </Shell>
  );
}
