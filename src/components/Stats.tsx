import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Sparkles, Ship } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/stat";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

export default function Stats() {
  return (
    <section className="bg-white py-10 sm:py-14 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section Header */}
        <ScrollReveal variant="fade-up" className="max-w-5xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF2F9] border border-[#022653]/20 text-xs font-black text-[#022653] shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PROVEN CAREER TRACK RECORD</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
            Accelerating your pathway into high-earning hospitality
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-4xl mx-auto font-normal">
            Practical, hands-on culinary and bakery training with comprehensive
            placement assistance preparing graduates for careers in top hotels,
            resorts, and cruise lines worldwide.
          </p>
        </ScrollReveal>

        {/* Bento Grid Trio matching reference Section 2 */}
        <StaggerContainer
          staggerDelay={0.1}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Card 1: Vibrant Azure Blue (lg:col-span-4) */}
          <StaggerItem className="lg:col-span-4 bg-[#00153D] text-white rounded-[32px] p-8 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
            {/* Background subtle light radial */}
            <div
              className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="space-y-4 relative z-10">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#F2CE63] bg-[#00153D]/30 px-3 py-1 rounded-full">
                Certification
              </span>

              <div className="space-y-1">
                <div className="text-5xl sm:text-6xl font-black tracking-tight flex items-center">
                  <AnimatedCounter value={100} suffix="%" align="left" />
                </div>
                <h3 className="text-lg font-black leading-snug">
                  Certification &amp; Placement Assistance
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                Practical, hands-on learning with dedicated placement
                assistance preparing graduates for careers in top hotels,
                resorts, and cruise lines worldwide.
              </p>
            </div>

            {/* Visual preview strip inside card */}
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/20 shadow-md">
              <Image
                src="/images/cruise-hospitality.jpg"
                alt="Luxury Cruise Ship Careers"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-2 left-2 bg-[#00153D]/90 text-white text-[10px] font-black px-2.5 py-1 rounded-full backdrop-blur-xs flex items-center gap-1.5">
                <Ship className="w-3 h-3 text-[#F2CE63]" />
                <span>Global Fleet Placement</span>
              </div>
            </div>
          </StaggerItem>

          {/* Card 2: Crisp White Card (lg:col-span-4) */}
          <StaggerItem className="lg:col-span-4 bg-white rounded-[32px] p-8 border border-slate-200/90 shadow-[0_4px_24px_rgba(0,21,61,0.04)] flex flex-col justify-between space-y-6 hover:border-[#022653]/40 hover:shadow-lg transition-all">
            <div className="space-y-4">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#022653] bg-[#EEF2F9] px-3 py-1 rounded-full border border-[#022653]/20">
                International Recognition
              </span>

              <div className="space-y-1">
                <div className="text-5xl sm:text-6xl font-black text-slate-950 tracking-tight flex items-center">
                  <AnimatedCounter value={100} suffix="+" align="left" />
                </div>
                <h3 className="text-lg font-black text-slate-950 leading-snug">
                  Institutions with Global Pathways
                </h3>
              </div>

              {/* CTH Authority Highlights */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-black text-slate-900">
                  <span className="text-[#022653]">
                    40+ Years Awarding Body
                  </span>
                  <span>100+ Countries Reach</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  Trusted UK awarding body recognized by employers and academic
                  institutions globally.
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                CTH qualifications open doors to international culinary careers
                and progression to degree or postgraduate programs globally.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs font-black text-[#022653]">
              <Image
                src="/cth-approved.png"
                alt="CTH Approved Centre"
                width={130}
                height={52}
                className="h-6.5 w-auto object-contain"
              />
              <span className="text-slate-400 font-semibold text-[11px]">
                CTH-UK Certified
              </span>
            </div>
          </StaggerItem>

          {/* Card 3: Electric Lime Card (lg:col-span-4) matching reference */}
          <StaggerItem className="lg:col-span-4 gold-metallic text-[#00153D] rounded-[32px] p-8 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
            <div className="space-y-4">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#00153D] bg-white/70 px-3 py-1 rounded-full border border-black/10">
                Global Hospitality Careers
              </span>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-black leading-tight tracking-tight text-[#00153D]">
                  Dedicated Placement Support
                </h3>
                <p className="text-xs sm:text-sm text-[#00153D]/85 leading-relaxed font-medium">
                  Our placement team connects graduates with verified career
                  opportunities across international hospitality, food service, and maritime sectors.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-xs font-black text-[#00153D]">
                  <CheckCircle2 className="w-4 h-4 text-[#00153D]" />
                  <span>Hotels, resorts, restaurants &amp; catering</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-black text-[#00153D]">
                  <CheckCircle2 className="w-4 h-4 text-[#00153D]" />
                  <span>Cruise lines, airlines &amp; event management</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-black text-[#00153D]">
                  <CheckCircle2 className="w-4 h-4 text-[#00153D]" />
                  <span>Hands-on labs &amp; career placement assistance</span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#00153D] hover:bg-black text-white font-black text-xs sm:text-sm py-4 px-6 rounded-full shadow-lg transition-all duration-200 active:scale-95"
              >
                <span>Explore Placement Pathways</span>
                <AnimatedArrow size={15} className="text-[#F2CE63]" />
              </Link>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
