import Image from "next/image";
import Link from "next/link";
import { ChefHat, Star } from "lucide-react";
import { Cta, Marquee, Nav, Photo, Seal, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { anton, bricolage, caveat } from "@/components/hero-previews/fonts";
import { CAMPUS, HERO_COURSES, VISIT } from "@/data/heroOptions";

export default function Hero3() {
  return (
    <Shell n={3} className="flex min-h-svh flex-col bg-[#F2CE63] text-[#00153D]">
      <Nav variant="block" />
      <section className="relative flex flex-1 flex-col lg:block lg:min-h-[700px]">
        <p aria-hidden="true" className={`${anton.className} hp-rise pt-4 text-center text-[24vw] leading-[1.05] whitespace-nowrap uppercase lg:absolute lg:inset-x-0 lg:top-2 lg:pt-0 lg:flex lg:justify-between lg:px-[2.5vw] lg:text-[min(16vw,32svh)]`}>
          <span>Go</span> <span>Global</span>
        </p>
        <div className="relative z-10 mx-auto -mt-[14vw] h-[440px] w-[262px] lg:absolute lg:bottom-0 lg:left-[40%] lg:mt-0 lg:aspect-[656/1103] lg:h-[min(94%,80svh)] lg:w-auto lg:-translate-x-1/2">
          <div className="hp-rise absolute inset-0" style={vars({ "--d": ".15s" })}>
            <Image src="/images/heroes/chef-cutout.webp" alt="Chef in whites and a tall toque" fill preload sizes="(max-width:1024px) 262px, 460px" className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,21,61,.25)]" />
          </div>
          <div className="absolute top-[22%] -right-8 lg:top-[52%] lg:-right-20">
            <Seal text="GOA'S FIRST CTH UK CENTRE • EST. 2025 •" className="size-28 bg-[#00153D] text-[#F2CE63] shadow-xl lg:size-36"><ChefHat size={34} /></Seal>
          </div>
        </div>

        <div className="relative z-20 order-last bg-[#00153D] px-5 pt-8 pb-10 text-white lg:absolute lg:bottom-10 lg:left-8 lg:w-[min(23vw,360px)] lg:bg-transparent lg:p-0 lg:text-[#00153D]">
          <h1 className={`${bricolage.className} text-[clamp(2.5rem,3.5vw,3.6rem)] leading-[0.95] font-extrabold tracking-[-0.045em]`}>Don&apos;t just learn a skill. Build a global career.</h1>
          <p className="mt-4 max-w-sm font-medium opacity-85">Hands-on culinary and hospitality training in Goa, with a UK qualification recognised in 100+ countries.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Cta href="/courses" kind="navy" square className="max-lg:ring-1 max-lg:ring-white/50">Explore courses</Cta>
            <Cta href={VISIT} kind="white" square>Visit campus</Cta>
          </div>
        </div>

        <div className="relative z-20 hidden lg:absolute lg:right-10 lg:bottom-10 lg:block lg:w-[min(30vw,420px)]">
          <p className={`${caveat.className} mb-3 -rotate-3 text-right text-3xl font-bold`}>Learn by doing!</p>
          <div className="relative ml-auto h-56 w-80">
            <div className="absolute top-0 left-0 h-48 w-40 -rotate-6 overflow-hidden rounded-lg border-[6px] border-white shadow-xl"><Photo src={CAMPUS.piping} alt="Student piping a cake" sizes="200px" /></div>
            <div className="absolute top-6 right-0 h-48 w-40 rotate-6 overflow-hidden rounded-lg border-[6px] border-white shadow-xl"><Photo src={CAMPUS.garnish} alt="Student garnishing plates" sizes="200px" /></div>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t-2 border-[#00153D] pt-4">
            <div><dt className="text-sm font-semibold">Placement assistance</dt><dd className={`${anton.className} text-5xl`}>100%</dd></div>
            <div><dt className="text-sm font-semibold">Years of CTH UK</dt><dd className={`${anton.className} text-5xl`}>40+</dd></div>
          </dl>
        </div>
      </section>
      <Marquee className="relative z-30 border-t-2 border-[#F2CE63] bg-[#00153D] py-4 pb-16 text-[#F2CE63]" dur="30s">
        {[...HERO_COURSES, ...HERO_COURSES].map((c, k) => (
          <span key={k} className="flex items-center">
            <Link href={c.href} className={`${anton.className} px-6 text-2xl tracking-wide uppercase hover:text-white`}>{c.name}</Link>
            <Star size={18} fill="currentColor" />
          </span>
        ))}
      </Marquee>
    </Shell>
  );
}
