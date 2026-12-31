"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Phone, MessageSquare } from "lucide-react";
import LondonHero from "@/components/LondonHero";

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

export default function Hero() {
  const [fabsClear, setFabsClear] = useState(true);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 640) {
        setFabsClear(true);
        return;
      }
      const dock = document.querySelector("[data-hero-dock]");
      if (!dock) return;
      const rect = dock.getBoundingClientRect();
      const fabTop = window.innerHeight - 56;
      const overlapping = rect.top < window.innerHeight - 8 && rect.bottom > fabTop + 8;
      setFabsClear(!overlapping);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <LondonHero home visitHref="#admissions" />

      <aside
        aria-label="Quick contact"
        className={`fixed right-3 bottom-4 z-40 flex flex-row gap-2.5 sm:top-1/2 sm:right-4 sm:bottom-auto sm:flex-col sm:-translate-y-1/2 sm:gap-3 ${fabsClear ? "" : "max-sm:hidden"}`}
      >
        <a
          href="tel:+918329208271"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#00153D] hover:bg-[#10305D] text-[#F2CE63] border border-[#F2CE63]/35 flex items-center justify-center shadow-2xl hover:scale-110 transition-all focus-visible:outline-2 focus-visible:outline-[#F2CE63]"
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

      <section
        aria-label="Accredited and Recruiting Partners"
        className="relative z-10 bg-white border-b border-slate-100 py-6 sm:py-7 overflow-hidden group"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-4 text-center">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
            CTH-UK Accredited Programs &amp; Global Career Pathways
          </p>
        </div>

        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max select-none">
            <div className="flex shrink-0 items-center gap-3 sm:gap-4 pr-3 sm:pr-4 animate-marquee will-change-transform">
              {[...partners, ...partners].map((p, idx) => (
                <div
                  key={`p1-${idx}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-xs font-bold text-slate-700 hover:border-[#022653]/50 hover:bg-[#EEF2F9] transition-colors whitespace-nowrap shadow-xs shrink-0 cursor-pointer"
                >
                  {p.name === "CTH UK" ? (
                    <Image src="/cth-logo2.png" alt="CTH UK" width={75} height={15} className="h-3.5 w-auto object-contain" />
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00153D]" />
                      <span className="text-slate-900 font-extrabold">{p.name}</span>
                    </>
                  )}
                  <span className="text-slate-400 text-[11px]">• {p.label}</span>
                </div>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-3 sm:gap-4 pr-3 sm:pr-4 animate-marquee will-change-transform" aria-hidden="true">
              {[...partners, ...partners].map((p, idx) => (
                <div
                  key={`p2-${idx}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-xs font-bold text-slate-700 hover:border-[#022653]/50 hover:bg-[#EEF2F9] transition-colors whitespace-nowrap shadow-xs shrink-0 cursor-pointer"
                >
                  {p.name === "CTH UK" ? (
                    <Image src="/cth-logo2.png" alt="" width={75} height={15} className="h-3.5 w-auto object-contain" />
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00153D]" />
                      <span className="text-slate-900 font-extrabold">{p.name}</span>
                    </>
                  )}
                  <span className="text-slate-400 text-[11px]">• {p.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
