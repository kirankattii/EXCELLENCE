import type { Metadata } from "next";
import CoursesCatalog from "@/components/CoursesCatalog";
import CoursesFaq from "@/components/CoursesFaq";
import CoursesHero from "@/components/CoursesHero";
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
        <div className="h-24 bg-[#00153D] lg:hidden" aria-hidden="true" />
        <div className="hidden lg:block">
          <CoursesHero page />
        </div>

        {/* 2. Interactive Course Catalog */}
        <section id="courses-catalog" className="scroll-mt-24 bg-white border-b border-slate-200/80 py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <CoursesCatalog />
          </div>
        </section>

        {/* 3. Frequently Asked Questions */}
        <CoursesFaq faqs={COURSES_FAQS} />
      </main>

    </div>
  );
}

