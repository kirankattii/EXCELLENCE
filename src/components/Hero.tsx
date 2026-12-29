"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare } from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { CurvedMobileMarquee } from "@/components/ui/curved-mobile-marquee";
import { HeroAtmosphere } from "@/components/ui/HeroAtmosphere";

export default function Hero() {
  const showcaseCards = [
    {
      title: "Diploma in Culinary Skills",
      subtitle: "CTH Level 2 • 6 Months Practical",
      badge: "CTH Level 2",
      image: "/images/courses/culinary-skills.jpg",
      link: "/courses/diploma-in-culinary-skills",
      featured: true,
    },
    {
      title: "Diploma in Patisserie & Confectionery",
      subtitle: "CTH Level 2 • Artisan Bakery Arts",
      badge: "CTH Level 2",
      image: "/images/courses/patisserie-skills.jpg",
      link: "/courses/diploma-in-patisserie-and-confectionery-skills",
    },
    {
      title: "Diploma in Cruise Hospitality Services",
      subtitle: "CTH Level 2 • Maritime Fleet Careers",
      badge: "CTH Level 2",
      image: "/images/courses/cruise-hospitality.jpg",
      link: "/courses/diploma-in-cruise-hospitality-services",
      featured: true,
    },
    {
      title: "Restaurant Front of House Service",
      subtitle: "CTH Level 2 • Fine Dining Etiquette",
      badge: "CTH Level 2",
      image: "/images/courses/front-of-house.jpg",
      link: "/courses/certificate-in-restaurant-front-of-house-service",
    },
    {
      title: "Certificate in Professional Bartending",
      subtitle: "CTH Level 2 • Craft Mixology & Bar Ops",
      badge: "CTH Level 2",
      image: "/testinomials/Copy of ASH09930.jpg",
      link: "/courses/certificate-in-professional-bartending-skills",
    },
    {
      title: "Award in Basic Cookery Skills",
      subtitle: "CTH Level 1 • Culinary Foundation",
      badge: "CTH Level 1",
      image: "/images/courses/basic-cookery.jpg",
      link: "/courses/award-in-basic-cookery-skills",
    },
    {
      title: "Working Professionals (RPL)",
      subtitle: "CTH UK • Fast-Track Certification",
      badge: "CTH RPL",
      image: "/images/training-kitchen.jpg",
      link: "/courses/recognition-of-prior-learning",
    },
  ];

  const partners = [
    { name: "CTH UK", label: "Awarding Body" },
    { name: "40+ Years", label: "Trusted UK Expertise" },
    { name: "100+ Countries", label: "Global Reach" },
    { name: "100+ Institutions", label: "Partner Pathways" },
    { name: "Hotels & Resorts", label: "Global Careers" },
    { name: "Restaurants & Catering", label: "Culinary Roles" },
    { name: "Cruise Lines", label: "Maritime Hospitality" },
    { name: "Airlines & Events", label: "Service Leadership" },
  ];

  return (
    <>
      <section className="relative pt-20 sm:pt-36 overflow-hidden text-white bg-gradient-to-b from-[#00153D] via-[#022653] to-[#10305D]">
        {/* Faded White Globe, UK Flag & Cruise Ship Atmosphere */}
        <HeroAtmosphere variant="home" />
        {/* Floating Side Action Icons (Right Edge on Desktop, Bottom Right on Mobile) */}
        <aside
          aria-label="Quick contact"
          className="fixed bottom-4 right-3 sm:bottom-auto sm:right-4 sm:top-1/2 sm:-translate-y-1/2 z-40 flex flex-col gap-2.5 sm:gap-3"
        >
          <a
            href="tel:+918329208271"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#00153D] hover:bg-[#10305D] text-[#FFD25E] flex items-center justify-center shadow-2xl hover:scale-110 transition-all focus-visible:outline-2 focus-visible:outline-[#FFD25E]"
            aria-label="Call Admissions Directly"
            title="Call Admissions: +91 8329208271"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </a>
          <a
            href="https://wa.me/918329208271?text=Hi%20Excellence%20Education%20Academy,%20I%20am%20interested%20in%20your%20culinary%20and%20hospitality%20courses."
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all focus-visible:outline-2 focus-visible:outline-[#25D366]"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </a>
        </aside>

        <div className="max-w-7xl mx-auto px-1 sm:px-8 relative z-10 text-center space-y-7 pt-4">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/35 backdrop-blur-md text-xs font-black text-white shadow-md">
            <span className="w-2 h-2 rounded-full bg-[#FFD25E] animate-pulse" />
            <span>EXCELLENCE EDUCATION ACADEMY • GOA</span>
          </div>

          {/* Main Central Heading matching Reference */}
          <div className="space-y-4 max-w-6xl mx-auto">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
              Craft Your Skills.{" "}
              <span className="text-[#FFD25E] drop-shadow-[0_4px_28px_rgba(255,210,94,0.45)] underline decoration-white/40 decoration-wavy decoration-1 underline-offset-8">
                Shape Your Future.
              </span>
            </h1>

            <p className="text-lg sm:text-2xl font-bold text-white/95 tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
              International Culinary &amp; Hospitality Education in Goa
            </p>

            <p className="text-base sm:text-xl text-white max-w-4xl mx-auto font-medium leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
              Train with industry-focused practical learning at Excellence
              Education Academy, an approved centre of the Confederation of
              Tourism &amp; Hospitality (CTH), UK.
            </p>
          </div>

          {/* Action Buttons matching Reference with Electric Lime */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1 w-full max-w-[280px] mx-auto sm:max-w-none sm:w-auto">
            <Link
              href="/courses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFD25E] hover:bg-[#EDC14F] text-[#00153D] font-black text-sm sm:text-base py-3 px-6 sm:py-4 sm:px-8 rounded-full shadow-[0_8px_24px_rgba(255,210,94,0.5)] hover:shadow-[0_16px_40px_rgba(255,210,94,0.7)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 hover:scale-105"
            >
              <span>Explore Our Courses</span>
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#00153D] flex items-center justify-center overflow-hidden">
                <AnimatedArrow
                  size={12}
                  boxClassName="h-3.5 w-3.5"
                  className="text-[#FFD25E]"
                />
              </div>
            </Link>

            <Link
              href="#admissions"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-white font-bold text-sm sm:text-base py-3 px-6 sm:py-4 sm:px-7 rounded-full border border-white/40 backdrop-blur-md transition-all duration-200 shadow-md"
            >
              <span>Book a Campus Visit</span>
            </Link>
          </div>

          {/* Trust Badges (hidden)
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 pt-1 text-xs text-white font-extrabold drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FFD25E]" />
              <span>40+ Years Trusted UK Awarding Body</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FFD25E]" />
              <span>100+ Countries Global Reach</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FFD25E]" />
              <span>100% CTH-UK Certification</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FFD25E]" />
              <span>100+ Partner Institutions</span>
            </span>
          </div>
          */}

          {/* Curved Movement Carousel (Mobile & Desktop) */}
          <div className="pt-4 sm:pt-7 pb-2 w-full overflow-hidden">
            <CurvedMobileMarquee cards={showcaseCards} speed={38} />
          </div>
        </div>

        {/* Divider fading seamlessly to pure white at bottom of section */}
        <div
          className="relative z-10 w-full pointer-events-none -mt-4 sm:-mt-8"
          aria-hidden="true"
        >
          <div className="h-16 sm:h-24 w-full bg-gradient-to-t from-white via-white/80 to-transparent" />
        </div>
      </section>

      {/* Partner Marquee Strip on clean pure white below the sky section */}
      <section
        aria-label="Accredited and Recruiting Partners"
        className="relative z-10 bg-white border-b border-slate-100 py-6 sm:py-7 overflow-hidden group"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-4 text-center">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
            CTH-UK Accredited Programs &amp; Global Career Pathways
          </p>
        </div>

        {/* Infinite Marquee Track with edge fade masks */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max select-none">
            {/* Track 1 */}
            <div className="flex shrink-0 items-center gap-3 sm:gap-4 pr-3 sm:pr-4 animate-marquee will-change-transform">
              {[...partners, ...partners].map((p, idx) => (
                <div
                  key={`p1-${idx}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-xs font-bold text-slate-700 hover:border-[#022653]/50 hover:bg-[#EEF2F9] transition-colors whitespace-nowrap shadow-xs shrink-0 cursor-pointer"
                >
                  {p.name === "CTH UK" ? (
                    <Image
                      src="/cth-logo2.png"
                      alt="CTH UK"
                      width={75}
                      height={15}
                      className="h-3.5 w-auto object-contain"
                    />
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#022653]" />
                      <span className="text-slate-900 font-extrabold">
                        {p.name}
                      </span>
                    </>
                  )}
                  <span className="text-slate-400 text-[11px]">
                    • {p.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Track 2 - Exact clone for seamless infinite loop */}
            <div
              className="flex shrink-0 items-center gap-3 sm:gap-4 pr-3 sm:pr-4 animate-marquee will-change-transform"
              aria-hidden="true"
            >
              {[...partners, ...partners].map((p, idx) => (
                <div
                  key={`p2-${idx}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-xs font-bold text-slate-700 hover:border-[#022653]/50 hover:bg-[#EEF2F9] transition-colors whitespace-nowrap shadow-xs shrink-0 cursor-pointer"
                >
                  {p.name === "CTH UK" ? (
                    <Image
                      src="/cth-logo2.png"
                      alt=""
                      width={75}
                      height={15}
                      className="h-3.5 w-auto object-contain"
                    />
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#022653]" />
                      <span className="text-slate-900 font-extrabold">
                        {p.name}
                      </span>
                    </>
                  )}
                  <span className="text-slate-400 text-[11px]">
                    • {p.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
