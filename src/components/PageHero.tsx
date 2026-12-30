import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { HeroAtmosphere } from "@/components/ui/HeroAtmosphere";

interface PageHeroProps {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
}

export default function PageHero({
  breadcrumbLabel,
  eyebrow,
  title,
  highlight,
  subtitle,
}: PageHeroProps) {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-24 overflow-hidden text-white bg-gradient-to-b from-[#00153D] via-[#00153D] to-[#022653]">
      {/* Faded White Globe, UK Flag & Cruise Ship Atmosphere */}
      <HeroAtmosphere />
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center space-y-6">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-xs font-bold text-white/95"
        >
          <Link href="/" className="hover:text-[#F2CE63] transition-colors">
            Home
          </Link>
          <ChevronRight
            className="w-3.5 h-3.5 text-[#F2CE63]"
            aria-hidden="true"
          />
          <span className="gold-text-metallic font-black">{breadcrumbLabel}</span>
        </nav>

        <div className="space-y-4 max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00153D]/30 border border-white/25 backdrop-blur-md text-[11px] font-black uppercase tracking-widest text-[#F2CE63]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.3)]">
            {title} <span className="gold-text-metallic">{highlight}</span>
          </h1>

          <p className="text-base sm:text-xl text-white/95 max-w-4xl mx-auto font-medium leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/75 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}

