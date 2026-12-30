import Link from "next/link";
import { Cta, Nav, Photo, Shell } from "@/components/hero-previews/kit";
import { vars } from "@/components/hero-previews/vars";
import { anton } from "@/components/hero-previews/fonts";
import { CAMPUS, HERO_COURSES, VISIT } from "@/data/heroOptions";

const C = HERO_COURSES;
const COLS = [
  [[CAMPUS.garnish, "Plating", "/gallery"], [C[3].image, "Bartending", C[3].href], [CAMPUS.mentor, "Mentorship", "/gallery"], [C[2].image, "Cruise", C[2].href]],
  [[CAMPUS.piping, "Patisserie", C[1].href], [C[4].image, "Front of House", C[4].href], [CAMPUS.kitchen, "Culinary", C[0].href], ["/images/blogs/french-patisserie-croissants.jpg", "Viennoiserie", C[1].href]],
  [[CAMPUS.graduates, "Our students", "/gallery"], [CAMPUS.bar, "Beverage lab", C[3].href], [CAMPUS.plating, "Brigade service", "/gallery"], ["/images/blogs/classical-knife-skills.jpg", "Knife skills", C[5].href]],
];

export default function Hero10() {
  return (
    <Shell n={10} className="flex min-h-svh flex-col bg-[#00122E] text-white">
      <Nav />
      <div className="relative flex flex-1 flex-col lg:justify-center">
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pt-10 pb-8 sm:px-8 lg:pointer-events-none lg:pb-24">
          <div className="max-w-xl lg:pointer-events-auto">
            <p className="hp-rise inline-block -rotate-2 bg-[#F2CE63] px-3 py-1 text-sm font-extrabold text-[#00153D] uppercase">Goa&apos;s first CTH UK centre</p>
            <h1 className={`${anton.className} hp-rise mt-6 text-[clamp(3.8rem,min(8vw,12svh),7.6rem)] leading-[0.98] uppercase`} style={vars({ "--d": ".1s" })}>
              Learn by doing.<br /><span className="text-[#F2CE63]">Lead with confidence.</span>
            </h1>
            <p className="hp-rise mt-6 max-w-md text-lg text-white/75" style={vars({ "--d": ".2s" })}>Real kitchens, real mentors and a UK qualification that travels to 100+ countries.</p>
            <div className="hp-rise mt-8 flex flex-wrap gap-3" style={vars({ "--d": ".3s" })}>
              <Cta href="/enroll" square>Apply now</Cta>
              <Cta href="/courses" kind="glass" square>See all courses</Cta>
            </div>
            <Link href={VISIT} className="mt-6 inline-block text-sm text-white/70 underline underline-offset-4 hover:text-white">Visit us in Alto Porvorim, Mon–Sat, 10 am–5 pm</Link>
          </div>
        </div>
        <div className="hp-pause relative h-[480px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] lg:absolute lg:-top-20 lg:right-0 lg:before:absolute lg:before:inset-x-0 lg:before:top-0 lg:before:z-10 lg:before:h-36 lg:before:bg-gradient-to-b lg:before:from-[#00122E] lg:before:to-transparent lg:bottom-0 lg:h-auto lg:w-[58%] lg:[mask-image:linear-gradient(to_right,transparent,black_25%)]">
          <div className="absolute -inset-x-6 -top-32 -bottom-32 grid -rotate-12 grid-cols-3 gap-3 sm:gap-4 lg:left-16">
            {COLS.map((col, k) => (
              <div key={k} className={`hp-marquee-y self-start ${k === 1 ? "hp-reverse" : ""}`} style={vars({ "--dur": `${34 + k * 8}s` })}>
                {[0, 1].map((r) => (
                  <div key={r} aria-hidden={r === 1} inert={r === 1}>
                    {col.map(([src, label, href], j) => (
                      <Link key={label} href={href} className={`group relative mb-3 block overflow-hidden rounded-2xl bg-[#022653] sm:mb-4 sm:rounded-3xl ${(j + k) % 2 ? "aspect-square" : "aspect-[3/4]"}`}>
                        <Photo src={src} alt={label} sizes="(max-width:1024px) 40vw, 22vw" className="transition-transform duration-500 group-hover:scale-110" />
                        <span className="absolute bottom-2 left-2 rounded-full bg-[#00153D]/80 px-2 py-1 text-[10px] font-semibold backdrop-blur group-hover:bg-[#F2CE63] group-hover:text-[#00153D] sm:bottom-4 sm:left-4 sm:px-3 sm:py-1.5 sm:text-xs">{label}</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}
