import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import CoursesOffered from "@/components/CoursesOffered";
import CoursesCatalog from "@/components/CoursesCatalog";
import CoursesFaq from "@/components/CoursesFaq";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { COURSE_PROGRAMS } from "@/data/courses";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "CTH-UK Culinary, Patisserie & Cruise Courses in Goa | Excellence Education Academy",
  description:
    "Explore internationally accredited CTH-UK culinary, patisserie, cruise hospitality, front of house, bartending, and RPL courses at Excellence Education Academy in Goa.",
  path: "/courses",
  keywords: [
    "CTH culinary courses Goa",
    "diploma in culinary skills Goa",
    "patisserie and confectionery course Goa",
    "cruise hospitality course Goa",
    "bartending certificate Goa",
    "RPL culinary certification",
  ],
  image: "/images/courses/culinary-skills.jpg",
  imageAlt: "CTH UK Culinary & Hospitality Courses in Goa",
});

const COURSES_FAQS = [
  {
    question: "Are Excellence Education Academy courses accredited by CTH UK?",
    answer:
      "Yes. Excellence Education Academy in Alto Porvorim, Goa is an Approved Centre for the Confederation of Tourism and Hospitality (CTH, UK). All diploma, certificate, and award qualifications are Ofqual-regulated and recognized internationally by hotels, resorts, and cruise lines.",
  },
  {
    question: "Who is eligible to enroll in CTH-UK culinary and hospitality courses?",
    answer:
      "Students from any academic stream (10th pass or equivalent and above) can apply for our CTH Level 1 and Level 2 culinary, patisserie, bartending, front-of-house, and cruise hospitality programs.",
  },
  {
    question: "Do the courses include hands-on commercial kitchen training?",
    answer:
      "Yes. Training is heavily practical, conducted inside our commercial hot kitchens, bakery and patisserie labs, and front-of-house service stations in Alto Porvorim, Goa, alongside CTH practical assessments.",
  },
  {
    question: "Does the academy provide cruise ship and hotel placement assistance?",
    answer:
      "Yes. We provide 100% placement assistance including CV preparation, interview coaching, culinary trade-test readiness, and career guidance for five-star hotels, luxury resorts, and international cruise lines.",
  },
];

const COURSES_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: COURSES_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const COURSES_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "CTH-UK Culinary & Hospitality Courses in Goa",
  itemListElement: COURSE_PROGRAMS.map((course, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: course.title,
    url: `${SITE_URL}/courses/${course.slug}`,
  })),
};

export default function CoursesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Courses", path: "/courses" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSES_FAQ_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSES_LIST_SCHEMA) }}
      />

      <main className="flex-grow">
        {/* 1. Hero Section */}
        <section className="relative pt-24 sm:pt-32 pb-20 sm:pb-24 overflow-hidden text-white bg-[#00153D]">
          {/* Big Ben & London Bridge Background Imagery (Mobile & Desktop) */}
          <Image
            src="/images/london-cth-mobile-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="md:hidden object-cover object-bottom opacity-85 pointer-events-none select-none"
            aria-hidden="true"
          />
          <Image
            src="/images/london-cth-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hidden md:block object-cover object-[center_35%] opacity-85 pointer-events-none select-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#00153D]/70 via-[#00153D]/45 to-[#00153D]/85 pointer-events-none"
            aria-hidden="true"
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center space-y-6">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-xs font-bold text-white/95"
            >
              <Link
                href="/"
                className="hover:text-[#F2CE63] transition-colors"
              >
                Home
              </Link>
              <ChevronRight
                className="w-3.5 h-3.5 text-[#F2CE63]"
                aria-hidden="true"
              />
              <span className="gold-text-metallic font-black">Courses</span>
            </nav>

            <div className="space-y-4 max-w-6xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00153D]/30 border border-white/25 backdrop-blur-md text-[11px] font-black uppercase tracking-widest text-[#F2CE63]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CTH-UK ACCREDITED CULINARY &amp; HOSPITALITY PROGRAMS</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.3)]">
                Courses to Build Your{" "}
                <span className="gold-text-metallic">Global Culinary Career</span>
              </h1>

              <p className="text-base sm:text-xl text-white/95 max-w-4xl mx-auto font-medium leading-relaxed">
                Internationally Accredited Programs Designed for Aspiring Chefs
                and Hospitality Professionals
              </p>
            </div>

            {/* Quick Summary Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                <Image
                  src="/cth-logo.png"
                  alt="CTH UK"
                  width={80}
                  height={16}
                  className="h-3.5 w-auto object-contain"
                />
                <span className="text-[11px] font-black text-slate-800">
                  Level 1 &amp; Level 2
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-xs font-extrabold">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F2CE63]" aria-hidden="true" />
                <span>10th Pass or Equivalent</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-xs font-extrabold">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F2CE63]" aria-hidden="true" />
                <span>Practical Training &amp; Assessments</span>
              </span>
            </div>
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/75 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </section>

        {/* 2. Courses Offered Overview */}
        <CoursesOffered />

        {/* 3. Interactive Course Catalog */}
        <section className="py-10 sm:py-14 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <CoursesCatalog />
          </div>
        </section>

        {/* 4. Frequently Asked Questions */}
        <CoursesFaq faqs={COURSES_FAQS} />
      </main>

    </div>
  );
}

