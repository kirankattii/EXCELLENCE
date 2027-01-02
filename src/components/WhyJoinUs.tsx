import Image from "next/image";
import { CheckCircle2, Sparkles } from "lucide-react";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/ScrollReveal";

export default function WhyJoinUs() {
  return (
    <section
      id="why-join-us"
      className="bg-white py-10 sm:py-14 border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 sm:space-y-10">
        {/* Section Header (moved from Stats) */}
        <ScrollReveal
          variant="fade-up"
          className="max-w-5xl mx-auto text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF2F9] border border-[#022653]/20 text-xs font-black text-[#022653] shadow-xs">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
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

        {/* Row 1: 1. British, 2. State, 3. Practical */}
        <StaggerContainer
          staggerDelay={0.1}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* 1. British CTH-UK Accreditation (Deep Navy) */}
          <StaggerItem className="lg:col-span-4 bg-[#00153D] text-white rounded-[28px] p-6 sm:p-7 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
            <div
              className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="space-y-3.5 relative z-10">
              <div className="inline-flex items-center gap-3">
                <span className="text-[11px] font-black uppercase tracking-widest text-[#F2CE63]">
                  International Recognition
                </span>
                <span
                  className="h-[2px] w-10 bg-[#F2CE63]/80 rounded-full"
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-2xl sm:text-[26px] font-black leading-tight tracking-tight text-white">
                British CTH-UK Accreditation
              </h3>

              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                Our association with the Confederation of Tourism &amp;
                Hospitality (CTH), UK ensures your qualification is recognized
                across over 100 countries, opening doors to global pathways.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-md">
              <Image
                src="/images/cth-plaque.jpg"
                alt="CTH - Confederation of Tourism & Hospitality Approved Centre Plaque"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </StaggerItem>

          {/* 2. State-of-the-Art Training Kitchens (Crisp White) */}
          <StaggerItem className="lg:col-span-4 bg-white rounded-[28px] p-6 sm:p-7 border border-slate-200/90 shadow-[0_4px_24px_rgba(0,21,61,0.04)] flex flex-col justify-between space-y-6 hover:border-[#022653]/40 hover:shadow-lg transition-all group">
            <div className="space-y-3.5">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#00153D] bg-[#FAF9FD] px-3.5 py-1 rounded-full border border-[#DAB040]/45">
                Campus Facilities
              </span>

              <h3 className="text-2xl sm:text-[26px] font-black text-[#00153D] leading-tight tracking-tight">
                State-of-the-Art Training Kitchens
              </h3>

              <div
                className="h-[2px] w-10 bg-[#DAB040] rounded-full"
                aria-hidden="true"
              />

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                In our modern kitchen and bakery labs, students train with
                professional-grade equipment designed to simulate real
                restaurant and luxury hotel environments.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200/80 shadow-md">
              <Image
                src="/eea-gallary/eea-gallary2.jpg"
                alt="State-of-the-Art Commercial Training Kitchen at Excellence Education Academy Goa"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </StaggerItem>

          {/* 3. Practical, Hands-On Learning (Shining Metallic Gold) */}
          <StaggerItem className="lg:col-span-4 gold-metallic text-[#00153D] rounded-[28px] p-6 sm:p-7 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
            <div className="space-y-3.5">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#00153D] bg-white/90 px-3.5 py-1 rounded-full shadow-xs">
                Hands-On Training
              </span>

              <h3 className="text-2xl sm:text-[26px] font-black leading-tight tracking-tight text-[#00153D]">
                Practical, Hands-On Learning
              </h3>

              <p className="text-xs sm:text-sm text-[#00153D]/90 leading-relaxed font-medium">
                Our curriculum blends classroom theory with extensive practical
                experience through live cooking demonstrations, hands-on lab
                sessions, and industry internships.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-black/10 shadow-md">
              <Image
                src="/images/courses/culinary-skills.jpg"
                alt="Chef plating dish during hands-on practical culinary training"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* Row 2: 4. Career Opportunities, 5. Dedicated Placement Support */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* 4. Career Opportunities */}
          <ScrollReveal
            variant="fade-up"
            delay={0.1}
            className="bg-white rounded-[28px] p-6 sm:p-8 border border-slate-200/90 shadow-[0_4px_24px_rgba(0,21,61,0.04)] hover:shadow-[0_16px_40px_rgba(2,38,83,0.08)] hover:border-[#022653]/40 transition-all duration-300 flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-3.5">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#00153D] bg-[#FAF9FD] px-3.5 py-1 rounded-full border border-[#DAB040]/45">
                Global Pathways
              </span>

              <h3 className="text-2xl sm:text-[26px] font-black text-[#00153D] leading-tight tracking-tight">
                Career Opportunities
              </h3>

              <div
                className="h-[2px] w-10 bg-[#DAB040] rounded-full"
                aria-hidden="true"
              />

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Graduates build rewarding careers across luxury hotels and
                resorts, fine-dining restaurants, international cruise lines,
                event management, and airline hospitality.
              </p>

              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2
                    className="w-4 h-4 text-[#022653] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Luxury hotels, resorts, and fine-dining restaurants</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2
                    className="w-4 h-4 text-[#022653] shrink-0"
                    aria-hidden="true"
                  />
                  <span>International cruise lines, airlines, and global events</span>
                </div>
              </div>
            </div>

            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <Image
                src="/images/cruise-hospitality.jpg"
                alt="Global Hospitality and Cruise Line Career Opportunities"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </ScrollReveal>

          {/* 5. Dedicated Placement Support */}
          <ScrollReveal
            variant="fade-up"
            delay={0.2}
            className="bg-[#00153D] text-white rounded-[28px] p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group"
          >
            <div
              className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="space-y-3.5 relative z-10">
              <div className="inline-flex items-center gap-3">
                <span className="text-[11px] font-black uppercase tracking-widest text-[#F2CE63]">
                  Global Hospitality Careers
                </span>
                <span
                  className="h-[2px] w-10 bg-[#F2CE63]/80 rounded-full"
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-2xl sm:text-[26px] font-black leading-tight tracking-tight text-white">
                Placement Support
              </h3>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed font-normal">
                We support students with structured career guidance, interview
                preparation, and placement assistance, connecting graduates with
                leading hospitality recruiters worldwide.
              </p>

              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                  <CheckCircle2
                    className="w-4 h-4 text-[#F2CE63] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Structured interview preparation and portfolio coaching</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                  <CheckCircle2
                    className="w-4 h-4 text-[#F2CE63] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Dedicated placement cell connecting graduates with recruiters</span>
                </div>
              </div>
            </div>

            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 shadow-md">
              <Image
                src="/images/placement-interview.jpg"
                alt="Hospitality career placement interview at Excellence Education Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
