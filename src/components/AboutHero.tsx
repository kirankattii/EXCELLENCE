import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { instrument, jakarta } from "@/components/hero-previews/fonts";
import "./about-hero.css";

const FACTS = [
  ["1st in Goa", "CTH UK centre"],
  ["Alto Porvorim", "Campus kitchens"],
  ["100+ countries", "Qualification reach"],
];

export default function AboutHero() {
  return (
    <section className={`${jakarta.className} about-hero relative isolate flex min-h-[62vh] flex-col overflow-hidden bg-[#00122E] text-white`}>
      <Image
        src="/eea-gallary/eea-gallary1.jpg"
        alt="Excellence Education Academy reception in Alto Porvorim"
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="about-hero-photo object-cover object-[62%_42%]"
      />
      <div className="about-hero-veil pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-4 pt-[5.75rem] sm:px-8 sm:pb-6 sm:pt-[6.75rem]">
        <nav aria-label="Breadcrumb" className="inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold text-white/80 sm:text-xs">
          <Link href="/" className="transition-colors hover:text-[#F2CE63]">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-[#F2CE63]" aria-hidden="true" />
          <span className="text-[#FFDF96]">About</span>
        </nav>

        <div className="mt-4 grid min-h-0 flex-1 items-end gap-3 sm:mt-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)] lg:items-center lg:gap-10">
          <div className="max-w-xl">
            <p className="text-[12px] font-semibold tracking-wide text-[#FFDF96] sm:text-sm">Excellence Education Academy, Goa</p>
            <h1 className={`${instrument.className} about-hero-title mt-1 text-[clamp(1.85rem,5.2vw,3.85rem)] leading-[0.92] text-white`}>
              About the academy
              <span className="mt-1 block italic text-[#FFDF96]">behind the CTH kitchen.</span>
            </h1>
            <p className="mt-1.5 max-w-md text-[13px] leading-snug text-white/90 sm:mt-2.5 sm:text-[15px] sm:leading-relaxed">
              Goa&apos;s CTH-accredited school for culinary arts, bakery, and hospitality, with practical training in Alto Porvorim.
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3">
              <Link href="/enroll" className="gold-shine inline-flex h-9 items-center gap-2 rounded-full pr-1 pl-3.5 text-[12px] font-bold text-[#00153D] sm:h-11 sm:pl-5 sm:text-sm">
                Enquire for admissions
                <span className="grid size-7 place-items-center rounded-full bg-[#00153D] sm:size-8">
                  <AnimatedArrow size={14} boxClassName="size-4" className="text-[#F2CE63]" />
                </span>
              </Link>
              <Link href="/courses" className="inline-flex h-9 items-center rounded-full bg-white/10 px-3.5 text-[12px] font-bold text-white ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/20 sm:h-11 sm:px-5 sm:text-sm">
                Explore courses
              </Link>
            </div>
          </div>

          <div className="hidden min-h-0 lg:grid lg:h-[min(38vh,340px)] lg:grid-cols-[1.35fr_0.75fr] lg:gap-3">
            <figure className="relative overflow-hidden rounded-[28px] ring-1 ring-white/20">
              <Image
                src="/eea-gallary/eea-gallary2.jpg"
                alt="Commercial hot kitchen at Excellence Education Academy"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 0vw, 32vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#00122E]/85 to-transparent px-4 py-3 text-sm font-semibold">
                Hot kitchen training floor
              </figcaption>
            </figure>
            <div className="grid grid-rows-2 gap-3">
              <figure className="relative overflow-hidden rounded-[22px] ring-1 ring-white/20">
                <Image
                  src="/eea-gallary/eea-gallary4.jpg"
                  alt="Bakery and pastry lab at Excellence Education Academy"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 0vw, 16vw"
                  className="object-cover"
                />
              </figure>
              <figure className="relative overflow-hidden rounded-[22px] ring-1 ring-white/20">
                <Image
                  src="/eea-gallary/eea-gallary6.jpg"
                  alt="Kitchen workstations at Excellence Education Academy"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 0vw, 16vw"
                  className="object-cover"
                />
              </figure>
            </div>
          </div>
        </div>

        <dl className="mt-2.5 grid grid-cols-3 gap-2 border-t border-white/15 pt-2 sm:mt-3 sm:gap-4 sm:pt-2.5">
          {FACTS.map(([value, label]) => (
            <div key={label} className="min-w-0">
              <dt className="truncate text-[10px] text-white/70 sm:text-xs">{label}</dt>
              <dd className={`${instrument.className} about-hero-title truncate text-sm text-[#FFDF96] sm:text-xl`}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
