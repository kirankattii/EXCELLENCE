import Image from "next/image";
import { Star, Quote, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface TestimonialItem {
  name: string;
  role: string;
  location: string;
  image: string;
  quote: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Brendon Francis Monteiro",
    role: "CTH Level 2 Diploma in Culinary Skills",
    location: "Graduated • Goa Campus",
    image: "/testinomials/BRENDON.jpg",
    quote:
      "The hands-on commercial kitchen training in Goa gave me complete confidence in classical techniques, knife precision, and brigade discipline—culminating in my official CTH UK Diploma.",
  },
  {
    name: "Ruchira Vijay Parab",
    role: "CTH Level 2 Diploma in Culinary Skills",
    location: "Graduated • Goa Campus",
    image: "/testinomials/RUCHIRA.jpg",
    quote:
      "Daily practical sessions with experienced chef mentors and UK-standard assessments transformed my passion for cooking into an internationally recognized hospitality qualification.",
  },
  {
    name: "Suzana John",
    role: "CTH Level 2 Diploma in Patisserie & Confectionery",
    location: "Graduated • Goa Campus",
    image: "/testinomials/SUZANA.jpg",
    quote:
      "Learning European pastry techniques, artisan baking, and plated desserts in small batches helped me master every skill needed for luxury patisserie kitchens.",
  },
  {
    name: "Deepkumari Kusari",
    role: "CTH Level 2 Diploma in Patisserie & Confectionery",
    location: "Graduated • Goa Campus",
    image: "/testinomials/DEEPKUMARI.jpg",
    quote:
      "From dough lamination to chocolate tempering, our faculty guided us step by step. Earning an Ofqual-regulated CTH diploma from the UK is a proud milestone in my career.",
  },
  {
    name: "Alisha Joyce Coutto",
    role: "Culinary & Hospitality Graduate",
    location: "Excellence Education Academy • Goa",
    image: "/testinomials/ALISHA JOYCE COUTTO.jpeg",
    quote:
      "The mentorship, structured practicals, and global hospitality focus at Excellence Education Academy prepared me to step into professional kitchens with real confidence.",
  },
  {
    name: "Swarali Shirodkar",
    role: "Culinary & Patisserie Graduate",
    location: "Excellence Education Academy • Goa",
    image: "/testinomials/Swarali Shirodkar.jpg",
    quote:
      "Training in a supportive, industry-grade environment with dedicated chef instructors made every lab session inspiring and career-focused.",
  },
];

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="w-[310px] sm:w-[470px] h-[205px] sm:h-[280px] shrink-0 rounded-[22px] sm:rounded-[24px] overflow-hidden bg-white border border-slate-200/90 card-shadow hover:border-[#1E6DEB]/35 hover:shadow-[0_16px_36px_-8px_rgba(30,109,235,0.16)] transition-all duration-300 flex flex-row">
      {/* Unobstructed Portrait Frame */}
      <div className="relative w-[120px] sm:w-[195px] h-full shrink-0 bg-slate-100 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 120px, 195px"
          className="object-cover object-top"
        />
      </div>

      {/* Compact High-Contrast Quote & Details */}
      <div className="p-3 sm:p-5 flex flex-col justify-between gap-2 flex-1 min-w-0">
        <div className="space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-[#F0F6FE] border border-[#1E6DEB]/15 text-[9.5px] sm:text-[10px] text-[#1E6DEB] font-bold truncate">
              <Star
                className="w-2.5 h-2.5 fill-[#1E6DEB] text-[#1E6DEB] shrink-0"
                aria-hidden="true"
              />
              <span>Verified Graduate</span>
            </span>
            <Quote
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1E6DEB]/60 shrink-0"
              aria-hidden="true"
            />
          </div>

          <p className="text-[11px] sm:text-[13px] text-slate-700 leading-snug sm:leading-relaxed font-normal line-clamp-3 sm:line-clamp-5">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <div className="pt-1.5 sm:pt-2 border-t border-slate-100">
          <h3 className="font-black text-xs sm:text-sm text-slate-950 tracking-tight truncate">
            {item.name}
          </h3>
          <p className="text-[10px] sm:text-[11px] font-bold text-[#1E6DEB] mt-0.5 truncate">
            {item.role}
          </p>
          <p className="text-[9.5px] sm:text-[10px] text-slate-500 mt-0.5 truncate">
            {item.location}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        {/* Section Header */}
        <ScrollReveal
          variant="fade-up"
          className="max-w-3xl mx-auto text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-black text-[#1E6DEB] shadow-xs">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>STUDENT SUCCESS STORIES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
            What our graduates say
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
            Hear from our CTH-certified graduates who trained in our Goa
            commercial kitchens and earned globally recognized UK hospitality
            diplomas.
          </p>
        </ScrollReveal>
      </div>

      {/* Slow Seamless Horizontal Marquee */}
      <div className="mt-12 group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <div
          className="flex shrink-0 items-stretch gap-6 pr-6 animate-marquee will-change-transform motion-reduce:animate-none"
          style={{ animationDuration: "95s" }}
        >
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-stretch gap-6 pr-6 animate-marquee will-change-transform motion-reduce:hidden"
          style={{ animationDuration: "95s" }}
        >
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={`dup-${item.name}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
