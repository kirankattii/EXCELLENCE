import Image from "next/image";
import { Sparkles } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

export default function Stats() {
  return (
    <section className="bg-white py-10 sm:py-14 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 sm:space-y-10">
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

        {/* Bento Grid Trio matching attached design */}
        <StaggerContainer
          staggerDelay={0.1}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Card 1: Deep Navy (#00153D) */}
          <StaggerItem className="lg:col-span-4 bg-[#00153D] text-white rounded-[28px] p-6 sm:p-7 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
            <div
              className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="space-y-3.5 relative z-10">
              <div className="inline-flex items-center gap-3">
                <span className="text-[11px] font-black uppercase tracking-widest text-[#F2CE63]">
                  Certification
                </span>
                <span className="h-[2px] w-10 bg-[#F2CE63]/80 rounded-full" aria-hidden="true" />
              </div>

              <h3 className="text-2xl sm:text-[26px] font-black leading-tight tracking-tight text-white">
                Certification &amp; Placement Assistance
              </h3>

              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                Practical, hands-on learning with dedicated placement support to
                help you build a strong career in the hospitality industry.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-md">
              <Image
                src="/images/courses/culinary-skills.jpg"
                alt="Chef plating dish in Excellence Education Academy kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </StaggerItem>

          {/* Card 2: Crisp White Card */}
          <StaggerItem className="lg:col-span-4 bg-white rounded-[28px] p-6 sm:p-7 border border-slate-200/90 shadow-[0_4px_24px_rgba(0,21,61,0.04)] flex flex-col justify-between space-y-6 hover:border-[#022653]/40 hover:shadow-lg transition-all group">
            <div className="space-y-3.5">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#00153D] bg-[#FAF9FD] px-3.5 py-1 rounded-full border border-[#DAB040]/45">
                International Recognition
              </span>

              <h3 className="text-2xl sm:text-[26px] font-black text-[#00153D] leading-tight tracking-tight">
                CTH UK Accredited Programmes
              </h3>

              <div className="h-[2px] w-10 bg-[#DAB040] rounded-full" aria-hidden="true" />

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Globally recognized qualifications from the Confederation of
                Tourism &amp; Hospitality (CTH), UK, opening doors to
                international career pathways and further studies worldwide.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200/80 shadow-md">
              <Image
                src="/images/cth-plaque.jpg"
                alt="CTH - Confederation of Tourism & Hospitality"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </StaggerItem>

          {/* Card 3: Shining Metallic Gold Card */}
          <StaggerItem className="lg:col-span-4 gold-metallic text-[#00153D] rounded-[28px] p-6 sm:p-7 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
            <div className="space-y-3.5">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#00153D] bg-white/90 px-3.5 py-1 rounded-full shadow-xs">
                Global Hospitality Careers
              </span>

              <h3 className="text-2xl sm:text-[26px] font-black leading-tight tracking-tight text-[#00153D]">
                Placement Support
              </h3>

              <p className="text-xs sm:text-sm text-[#00153D]/90 leading-relaxed font-medium">
                Our team connects graduates with relevant career opportunities
                across hotels, resorts, restaurants, cruise lines and the wider
                hospitality industry.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-black/10 shadow-md">
              <Image
                src="/images/placement-interview.jpg"
                alt="Hospitality career placement interview at Excellence Education Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
