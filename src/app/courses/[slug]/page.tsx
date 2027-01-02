import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Cake,
  CheckCircle2,
  ChefHat,
  ChevronRight,
  Clock,
  Coffee,
  Compass,
  GraduationCap,
  HeartHandshake,
  Hotel,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Ship,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { HeroAtmosphere } from "@/components/ui/HeroAtmosphere";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/ScrollReveal";
import {
  COURSE_PROGRAMS,
  getCourseBySlug,
  type CourseIconName,
} from "@/data/courses";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const params: Array<{ slug: string }> = [];
  for (const course of COURSE_PROGRAMS) {
    params.push({ slug: course.slug });
    if (course.id !== course.slug) {
      params.push({ slug: course.id });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return {
      title: "Course Not Found | Excellence Education Academy",
    };
  }

  const canonicalPath = `/courses/${course.slug}`;

  return {
    title: `${course.title} | Excellence Education Academy Goa`,
    description: `${course.tagline}. ${course.description}`,
    keywords: [
      course.title,
      `${course.title} Goa`,
      "CTH UK diploma Goa",
      "Excellence Education Academy",
      course.level,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${course.title} – CTH UK Qualification in Goa`,
      description: course.tagline,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: course.image,
          width: 1200,
          height: 675,
          alt: course.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${course.title} – CTH UK Qualification in Goa`,
      description: course.tagline,
      images: [course.image],
    },
  };
}

function CourseIcon({
  name,
  className = "w-6 h-6",
}: {
  name: CourseIconName;
  className?: string;
}) {
  switch (name) {
    case "chef":
      return <ChefHat className={className} aria-hidden="true" />;
    case "cake":
      return <Cake className={className} aria-hidden="true" />;
    case "ship":
      return <Ship className={className} aria-hidden="true" />;
    case "wine":
      return <Wine className={className} aria-hidden="true" />;
    case "hotel":
      return <Hotel className={className} aria-hidden="true" />;
    case "utensils":
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case "award":
    default:
      return <Award className={className} aria-hidden="true" />;
  }
}

function getSkillIcon(skill: string, idx: number) {
  const lower = skill.toLowerCase();
  if (
    lower.includes("wine") ||
    lower.includes("sommelier") ||
    lower.includes("glassware") ||
    lower.includes("beverage") ||
    lower.includes("beer")
  ) {
    return <Wine className="w-5 h-5" aria-hidden="true" />;
  }
  if (
    lower.includes("coffee") ||
    lower.includes("tea") ||
    lower.includes("barista")
  ) {
    return <Coffee className="w-5 h-5" aria-hidden="true" />;
  }
  if (
    lower.includes("conflict") ||
    lower.includes("complaint") ||
    lower.includes("resolution") ||
    lower.includes("manner") ||
    lower.includes("etiquette") ||
    lower.includes("guest") ||
    lower.includes("posture")
  ) {
    return <HeartHandshake className="w-5 h-5" aria-hidden="true" />;
  }
  if (
    lower.includes("safety") ||
    lower.includes("hygiene") ||
    lower.includes("compliance") ||
    lower.includes("haccp") ||
    lower.includes("health")
  ) {
    return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
  }
  if (
    lower.includes("upsell") ||
    lower.includes("menu") ||
    lower.includes("storytelling") ||
    lower.includes("sales") ||
    lower.includes("speed")
  ) {
    return <TrendingUp className="w-5 h-5" aria-hidden="true" />;
  }
  if (
    lower.includes("banquet") ||
    lower.includes("dining") ||
    lower.includes("private") ||
    lower.includes("restaurant") ||
    lower.includes("hotel") ||
    lower.includes("service")
  ) {
    return <Hotel className="w-5 h-5" aria-hidden="true" />;
  }
  if (
    lower.includes("table") ||
    lower.includes("knife") ||
    lower.includes("culinary") ||
    lower.includes("cookery") ||
    lower.includes("food")
  ) {
    return <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />;
  }
  if (
    lower.includes("pastry") ||
    lower.includes("bake") ||
    lower.includes("patisserie") ||
    lower.includes("cake") ||
    lower.includes("dessert")
  ) {
    return <Cake className="w-5 h-5" aria-hidden="true" />;
  }
  if (
    lower.includes("cruise") ||
    lower.includes("ship") ||
    lower.includes("maritime")
  ) {
    return <Ship className="w-5 h-5" aria-hidden="true" />;
  }

  const fallbacks = [
    <Sparkles key="1" className="w-5 h-5" aria-hidden="true" />,
    <BadgeCheck key="2" className="w-5 h-5" aria-hidden="true" />,
    <Award key="3" className="w-5 h-5" aria-hidden="true" />,
    <Users key="4" className="w-5 h-5" aria-hidden="true" />,
    <Compass key="5" className="w-5 h-5" aria-hidden="true" />,
    <CheckCircle2 key="6" className="w-5 h-5" aria-hidden="true" />,
  ];
  return fallbacks[idx % fallbacks.length];
}

function getRoleIcon(
  role: string,
  idx: number,
  iconClass = "w-3.5 h-3.5 text-[#F2CE63] group-hover:text-[#00153D] transition-colors",
) {
  const lower = role.toLowerCase();
  if (
    lower.includes("cruise") ||
    lower.includes("ship") ||
    lower.includes("fleet") ||
    lower.includes("marine")
  ) {
    return <Ship className={iconClass} aria-hidden="true" />;
  }
  if (
    lower.includes("bar") ||
    lower.includes("sommelier") ||
    lower.includes("beverage") ||
    lower.includes("wine") ||
    lower.includes("beer")
  ) {
    return <Wine className={iconClass} aria-hidden="true" />;
  }
  if (
    lower.includes("chef") ||
    lower.includes("cook") ||
    lower.includes("culinary") ||
    lower.includes("kitchen")
  ) {
    return <ChefHat className={iconClass} aria-hidden="true" />;
  }
  if (
    lower.includes("pastry") ||
    lower.includes("baker") ||
    lower.includes("patisserie") ||
    lower.includes("cake")
  ) {
    return <Cake className={iconClass} aria-hidden="true" />;
  }
  if (
    lower.includes("hotel") ||
    lower.includes("resort") ||
    lower.includes("banquet") ||
    lower.includes("restaurant") ||
    lower.includes("dining")
  ) {
    return <Hotel className={iconClass} aria-hidden="true" />;
  }
  if (
    lower.includes("supervisor") ||
    lower.includes("manager") ||
    lower.includes("captain") ||
    lower.includes("executive") ||
    lower.includes("lead")
  ) {
    return <TrendingUp className={iconClass} aria-hidden="true" />;
  }
  if (
    lower.includes("guest") ||
    lower.includes("service") ||
    lower.includes("host") ||
    lower.includes("server") ||
    lower.includes("associate")
  ) {
    return <Users className={iconClass} aria-hidden="true" />;
  }

  const icons = [
    <Briefcase key="1" className={iconClass} aria-hidden="true" />,
    <BadgeCheck key="2" className={iconClass} aria-hidden="true" />,
    <Star key="3" className={iconClass} aria-hidden="true" />,
    <Award key="4" className={iconClass} aria-hidden="true" />,
  ];
  return icons[idx % icons.length];
}

const ROLE_IMAGE_MAP: Record<string, string> = {
  // Culinary Skills
  "Commis Chef": "/images/careers/commis-chef.jpg",
  "Kitchen Assistant": "/eea-gallary/eea-gallary2.jpg",
  "Line Cook": "/images/blogs/classical-knife-skills.jpg",
  "Pastry Assistant": "/images/careers/pastry-chef.jpg",
  "Hotel Kitchen Associate": "/images/courses/culinary-skills.jpg",
  "Cruise Line Galley Staff": "/images/careers/cruise-galley.jpg",
  "Resort Chef": "/images/culinary-hero.jpg",
  "Catering Assistant": "/images/blogs/five-french-mother-sauces.jpg",
  "Food Production Associate": "/eea-gallary/eea-gallary6.jpg",

  // Patisserie & Confectionery
  "Pastry Chef": "/images/careers/pastry-chef.jpg",
  "Bakery Chef": "/eea-gallary/eea-gallary5.jpg",
  "Commis Pastry Chef": "/images/blogs/french-patisserie-croissants.jpg",
  "Chocolatier": "/images/careers/cake-artist.jpg",
  "Cake Artist & Decorator": "/testinomials/Copy of ASH09978.jpg",
  "Artisan Baker": "/eea-gallary/eea-gallary4.jpg",
  "Dessert Chef": "/images/courses/patisserie-skills.jpg",
  "Bakery & Café Professional": "/images/careers/bakery-cafe.jpg",
  "Cruise Line Pastry Staff": "/testinomials/Copy of ASH09981.jpg",
  "Bakery Entrepreneur": "/images/patisserie-skills.jpg",

  // Cruise Hospitality
  "Food & Beverage Attendant": "/images/careers/fine-dining-service.jpg",
  "Restaurant Steward": "/images/blogs/silver-service-dining.jpg",
  "Cabin Steward / Housekeeping Attendant": "/images/careers/cruise-hospitality-crew.jpg",
  "Guest Service Associate": "/images/courses/front-of-house.jpg",
  "Buffet Attendant": "/images/careers/banquet-hospitality.jpg",
  "Bar Utility Staff": "/images/careers/mixologist-bar.jpg",
  "Cruise Hospitality Crew Member": "/images/cruise-hospitality.jpg",
  "Luxury Resort Hospitality Associate": "/images/placement-interview.jpg",

  // Bartending & Mixology
  "Bartender": "/images/careers/mixologist-bar.jpg",
  "Mixologist": "/images/blogs/mixology-and-barista.jpg",
  "Bar Steward": "/images/courses/bartending-skills.jpg",
  "Lounge Bartender": "/testinomials/Copy of ASH09930.jpg",
  "Beverage Service Associate": "/images/barista-beverage.jpg",
  "Cruise Ship Bartender": "/images/careers/cruise-hospitality-crew.jpg",
  "Hotel & Resort Bartender": "/images/careers/fine-dining-service.jpg",
  "Restaurant Beverage Service Professional": "/images/blogs/silver-service-dining.jpg",

  // Food & Beverage / Restaurant Service
  "Restaurant Server": "/images/careers/fine-dining-service.jpg",
  "Food & Beverage Associate": "/images/blogs/silver-service-dining.jpg",
  "Fine Dining Service Professional": "/testinomials/Copy of ASH09987.jpg",
  "Banquet Associate": "/images/careers/banquet-hospitality.jpg",
  "Bar Service Assistant": "/images/careers/mixologist-bar.jpg",
  "Café Supervisor": "/images/careers/bakery-cafe.jpg",
  "Restaurant Host/Hostess": "/images/courses/front-of-house.jpg",
  "Cruise Line Food & Beverage Crew": "/images/careers/cruise-hospitality-crew.jpg",
  "Hotel Restaurant Associate": "/images/placement-interview.jpg",
  "Guest Service Executive": "/images/blogs/culinary-career-ladder.jpg",

  // Basic Cookery
  "Kitchen Helper": "/eea-gallary/eea-gallary3.jpg",
  "Trainee Cook": "/images/courses/basic-cookery.jpg",
  "Commis Chef (Trainee)": "/images/careers/commis-chef.jpg",
  "Food Preparation Assistant": "/testinomials/Copy of ASH09965.jpg",
};

function getRoleImage(role: string): string {
  return ROLE_IMAGE_MAP[role] ?? "/images/careers/commis-chef.jpg";
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  // Related courses (excluding current)
  const relatedCourses = COURSE_PROGRAMS.filter(
    (c) => c.id !== course.id,
  ).slice(0, 3);

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    url: `${SITE_URL}/courses/${course.slug}`,
    image: `${SITE_URL}${course.image}`,
    educationalCredentialAwarded: course.awardingBody,
    provider: {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      sameAs: SITE_URL,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      location: {
        "@type": "Place",
        name: SITE_NAME,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "The Capital, 660/3, above Max Showroom, Defence Colony, Alto Porvorim",
          addressLocality: "Porvorim",
          addressRegion: "Goa",
          postalCode: "403521",
          addressCountry: "IN",
        },
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Courses", path: "/courses" },
          { name: course.title, path: `/courses/${course.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />

      <main className="flex-grow">
        {/* 1. Hero Section */}
        <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden text-white bg-gradient-to-b from-[#00153D] via-[#00153D] to-[#022653]">
          {/* Faded White Globe, UK Flag & Cruise Ship Atmosphere */}
          <HeroAtmosphere />
          {/* Subtle decorative glow */}
          <div
            className="absolute top-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -left-20 w-96 h-96 bg-[#F2CE63]/15 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 space-y-8">
            {/* Breadcrumb Navigation */}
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
              <Link
                href="/courses"
                className="hover:text-[#F2CE63] transition-colors"
              >
                Courses
              </Link>
              <ChevronRight
                className="w-3.5 h-3.5 text-[#F2CE63]"
                aria-hidden="true"
              />
              <span className="gold-text-metallic font-black truncate max-w-[200px] sm:max-w-none">
                {course.shortTitle}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Heading, Badges, Tagline, Actions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 gold-metallic text-[#00153D] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{course.level}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 border border-white/30 backdrop-blur-md text-xs font-extrabold text-white">
                    <Clock
                      className="w-3 h-3 text-[#F2CE63]"
                      aria-hidden="true"
                    />
                    <span>{course.shortDuration}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/25 border border-white/20 backdrop-blur-md text-xs font-extrabold text-white">
                    <ShieldCheck
                      className="w-3 h-3 text-[#F2CE63]"
                      aria-hidden="true"
                    />
                    <span>Ofqual UK Regulated</span>
                  </span>
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.3)]">
                    {course.title}
                  </h1>
                  <p className="text-lg sm:text-2xl text-[#F2CE63] font-extrabold tracking-tight">
                    {course.tagline}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-white/95 leading-relaxed font-normal max-w-2xl">
                  {course.description}
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 pt-1 sm:pt-2">
                  <Link
                    href={`/enroll?course=${course.id}`}
                    className="inline-flex items-center gap-1.5 sm:gap-2.5 gold-shine hover:brightness-105 text-[#00153D] font-black text-[11px] sm:text-base px-3.5 sm:px-8 py-2 sm:py-4 rounded-full shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                  >
                    <span>Apply for Admission</span>
                    <AnimatedArrow
                      size={12}
                      boxClassName="h-3.5 w-3.5 sm:h-5 sm:w-[17px]"
                    />
                  </Link>
                  <a
                    href="https://wa.me/919607622999?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20the%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-2 sm:py-4 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-md text-[11px] sm:text-sm font-extrabold text-white transition-all hover:-translate-y-0.5 active:scale-95"
                  >
                    <Phone
                      className="w-3 h-3 sm:w-4 sm:h-4 text-[#F2CE63]"
                      aria-hidden="true"
                    />
                    <span>Speak to Counselor</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Dedicated AI Image Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-[32px] overflow-hidden border-2 border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.3)] bg-slate-900 group aspect-[4/3] sm:aspect-[16/11]">
                  <Image
                    src={course.image}
                    alt={course.imageAlt}
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00153D]/85 via-transparent to-transparent pointer-events-none" />

                  {/* Floating Award badge on Image */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <div className="flex items-center gap-2 bg-[#00153D]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
                      <Image
                        src="/cth-logo.png"
                        alt="CTH UK"
                        width={70}
                        height={16}
                        className="h-3 w-auto object-contain brightness-0 invert"
                      />
                      <span className="text-[10px] font-black text-[#F2CE63] uppercase tracking-wider">
                        UK Accredited
                      </span>
                    </div>

                    <span className="gold-metallic text-[#00153D] px-3 py-1 rounded-full text-xs font-black shadow-sm">
                      {course.shortDuration}
                    </span>
                  </div>

                  {/* Caption badge at bottom */}
                  <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                    <p className="text-xs font-bold text-white/90 line-clamp-2 bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                      {course.imageAlt}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </section>

        {/* 2. Key Facts Strip */}
        <section className="relative z-20 -mt-10 sm:-mt-14 pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <ScrollReveal
              variant="fade-up"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 p-2 sm:p-5 rounded-2xl sm:rounded-[32px] bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_20px_50px_-10px_rgba(0,21,61,0.12)]"
            >
              {/* Fact 1: Duration */}
              <div className="flex items-center sm:items-start gap-2.5 sm:gap-3.5 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FAF9FD] border border-slate-200/70 hover:border-[#022653]/40 hover:bg-[#EEF2F9]/50 transition-all duration-200 group">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-2xl bg-white border border-slate-200 text-[#022653] flex items-center justify-center flex-shrink-0 shadow-xs group-hover:bg-[#00153D] group-hover:text-white transition-colors">
                  <Clock className="w-3.5 h-3.5 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[8.5px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Duration
                  </span>
                  <h3 className="text-xs sm:text-lg font-black text-slate-950 sm:truncate leading-tight sm:leading-normal">
                    {course.shortDuration}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-medium line-clamp-1">
                    Practical + Theory Curriculum
                  </p>
                </div>
              </div>

              {/* Fact 2: Eligibility */}
              <div className="flex items-center sm:items-start gap-2.5 sm:gap-3.5 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FAF9FD] border border-slate-200/70 hover:border-[#022653]/40 hover:bg-[#EEF2F9]/50 transition-all duration-200 group">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-2xl bg-white border border-slate-200 text-[#022653] flex items-center justify-center flex-shrink-0 shadow-xs group-hover:bg-[#00153D] group-hover:text-white transition-colors">
                  <GraduationCap
                    className="w-3.5 h-3.5 sm:w-5 sm:h-5"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[8.5px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Eligibility
                  </span>
                  <h3 className="text-xs sm:text-lg font-black text-slate-950 sm:truncate leading-tight sm:leading-normal">
                    {course.eligibility.includes("10th") ||
                    course.eligibility.includes("Class 10") ? (
                      <>
                        <span className="block sm:inline">10th Pass or</span>{" "}
                        <span className="block sm:inline">Equivalent</span>
                      </>
                    ) : (
                      "Working Professionals"
                    )}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-medium line-clamp-1">
                    Open to all streams
                  </p>
                </div>
              </div>

              {/* Fact 3: Awarding Body */}
              <div className="flex items-center sm:items-start gap-2.5 sm:gap-3.5 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FAF9FD] border border-slate-200/70 hover:border-[#022653]/40 hover:bg-[#EEF2F9]/50 transition-all duration-200 group">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-2xl bg-white border border-slate-200 text-[#022653] flex items-center justify-center flex-shrink-0 shadow-xs group-hover:bg-[#00153D] group-hover:text-white transition-colors">
                  <Award className="w-3.5 h-3.5 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[8.5px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Awarding Body
                  </span>
                  <h3 className="text-xs sm:text-lg font-black text-slate-950 sm:truncate leading-tight sm:leading-normal">
                    CTH, London (UK)
                  </h3>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-medium line-clamp-1">
                    Ofqual (UK) Regulated
                  </p>
                </div>
              </div>

              {/* Fact 4: Mode of Study */}
              <div className="flex items-center sm:items-start gap-2.5 sm:gap-3.5 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FAF9FD] border border-slate-200/70 hover:border-[#022653]/40 hover:bg-[#EEF2F9]/50 transition-all duration-200 group">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-2xl bg-white border border-slate-200 text-[#022653] flex items-center justify-center flex-shrink-0 shadow-xs group-hover:bg-[#00153D] group-hover:text-white transition-colors">
                  <UtensilsCrossed
                    className="w-3.5 h-3.5 sm:w-5 sm:h-5"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[8.5px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Learning Mode
                  </span>
                  <h3 className="text-xs sm:text-lg font-black text-slate-950 sm:truncate leading-tight sm:leading-normal">
                    80% Practical Labs
                  </h3>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-medium line-clamp-1">
                    Industry-Standard Kitchens
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 3. Course Overview & Program Details */}
        <section className="py-10 sm:py-14 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
              {/* Left narrative */}
              <ScrollReveal
                variant="fade-up"
                className="lg:col-span-7 space-y-5"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2F9] border border-[#022653]/20 text-[11px] font-black text-[#022653]">
                  <CourseIcon name={course.iconName} className="w-3.5 h-3.5" />
                  <span>PROGRAM OVERVIEW</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-snug">
                  About This CTH-UK Qualification
                </h2>

                <div className="prose prose-slate max-w-none space-y-3.5 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                  <p>{course.overview}</p>
                  {course.secondaryOverview && (
                    <p>{course.secondaryOverview}</p>
                  )}
                </div>

                {course.practicalTraining && (
                  <div className="rounded-2xl bg-[#FAF9FD] border border-slate-200/90 p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-[#022653]">
                      <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                      <h3 className="text-base font-black text-slate-950">
                        Intensive Practical Training Focus
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {course.practicalTraining}
                    </p>
                  </div>
                )}
              </ScrollReveal>

              {/* Right sticky highlights box */}
              <ScrollReveal
                variant="fade-up"
                delay={0.1}
                className="lg:col-span-5 space-y-6"
              >
                <div className="rounded-[32px] bg-gradient-to-br from-[#00153D] to-[#10305D] text-white p-7 sm:p-9 shadow-xl relative overflow-hidden space-y-6">
                  <div
                    className="absolute -top-16 -right-16 w-48 h-48 bg-[#00153D]/30 rounded-full blur-3xl pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="space-y-2 relative z-10">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#F2CE63]">
                      AT A GLANCE
                    </span>
                    <h3 className="text-2xl font-black tracking-tight">
                      Why Choose This Qualification?
                    </h3>
                  </div>

                  <ul className="space-y-3.5 relative z-10 text-xs sm:text-sm text-slate-200">
                    {course.whyChooseCourse.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#F2CE63] flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-white/10 relative z-10">
                    <Link
                      href={`/enroll?course=${course.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 gold-shine hover:brightness-105 text-[#00153D] font-black text-sm py-4 px-6 rounded-full shadow-lg transition-all active:scale-95"
                    >
                      <span>Enroll in this Course</span>
                      <AnimatedArrow size={14} />
                    </Link>
                  </div>
                </div>

                {/* Recognition of Awarding Body */}
                <div className="rounded-3xl bg-white border border-slate-200/90 p-6 flex items-center gap-5 shadow-xs">
                  <div className="relative w-20 h-16 flex-shrink-0 bg-slate-50 rounded-2xl p-2 border border-slate-100 flex items-center justify-center">
                    <Image
                      src="/cth-approved.png"
                      alt="CTH Approved Centre"
                      width={120}
                      height={48}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-950">
                      CTH Approved Centre (Ofqual UK)
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      Globally recognized British standard that complies with
                      international culinary and hospitality accreditation.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 4. Curriculum / What You Will Learn */}
        <section className="py-10 sm:py-14 bg-[#FAF9FD] border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <ScrollReveal
              variant="fade-up"
              className="max-w-5xl mx-auto text-center space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-black text-[#022653] shadow-xs">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>COMPREHENSIVE SYLLABUS</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
                What You Will Learn
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl mx-auto font-normal">
                Hands-on commercial competencies designed in collaboration with
                hospitality industry leaders and CTH-UK standards.
              </p>
            </ScrollReveal>

            {/* Curriculum Cards Grid: Compact, balanced 2-column directory */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 max-w-5xl mx-auto">
              {course.whatYouWillLearn.map((topic, idx) => (
                <StaggerItem
                  key={idx}
                  className="bg-white rounded-2xl p-3.5 sm:px-4 sm:py-3.5 border border-slate-200/90 shadow-xs hover:border-[#022653]/50 hover:bg-[#FDFEFF] transition-all duration-200 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#EEF2F9] border border-[#022653]/20 text-[#022653] font-black text-xs flex items-center justify-center flex-shrink-0 group-hover:bg-[#00153D] group-hover:text-white transition-colors">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#022653] transition-colors leading-snug">
                      {topic}
                    </h3>
                  </div>
                  <CheckCircle2
                    className="w-4 h-4 text-slate-300 group-hover:text-[#022653] flex-shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* If Core Units are present (e.g. Front of House) */}
            {course.coreUnits && (
              <div className="rounded-[32px] bg-white border border-slate-200 p-6 sm:p-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#00153D] text-white flex items-center justify-center">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#022653]">
                      MANDATORY CTH CURRICULUM
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                      7 Core Units of Study
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {course.coreUnits.map((unit, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-2.5"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#022653] flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{unit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* If Assessment Methods are present (e.g. Basic Cookery) */}
            {course.assessmentMethods && (
              <div className="rounded-[32px] bg-white border border-slate-200 p-6 sm:p-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl gold-metallic text-[#00153D] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#022653]">
                      EXAMINATION &amp; EVALUATION
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                      Assessment Methods
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {course.assessmentMethods.map((method, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-3"
                    >
                      <Sparkles
                        className="w-4 h-4 text-[#022653] flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{method}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. Skills You Will Develop */}
        {course.skillsDeveloped && (
          <section className="py-10 sm:py-14 bg-white border-b border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
              <ScrollReveal
                variant="fade-up"
                className="max-w-5xl mx-auto text-center space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF2F9] border border-[#022653]/20 text-xs font-black text-[#022653]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>INDUSTRY COMPETENCIES</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
                  Skills You Will Develop
                </h2>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl mx-auto font-normal">
                  Beyond recipes and drills, you develop professional attitude,
                  commercial speed, and international hospitality standards.
                </p>
              </ScrollReveal>

              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 max-w-6xl mx-auto">
                {course.skillsDeveloped.map((skill, idx) => (
                  <StaggerItem
                    key={idx}
                    className="p-4 sm:p-4.5 rounded-2xl bg-[#FAF9FD] hover:bg-white border border-slate-200/90 hover:border-[#022653]/40 hover:shadow-sm transition-all duration-200 flex items-start gap-3.5 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#022653] flex items-center justify-center flex-shrink-0 group-hover:bg-[#00153D] group-hover:text-white group-hover:border-[#022653] transition-colors shadow-xs">
                      {getSkillIcon(skill, idx)}
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#022653]">
                        Competency {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#022653] transition-colors leading-snug">
                        {skill}
                      </h3>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        )}

        {/* 6. Career Opportunities & Progression */}
        <section className="py-10 sm:py-14 bg-[#00153D] text-white relative overflow-hidden">
          <div
            className="absolute top-0 right-10 w-[500px] h-[500px] bg-[#00153D]/20 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-[#F2CE63]/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12 relative z-10">
            <ScrollReveal
              variant="fade-up"
              className="max-w-5xl mx-auto text-center space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-black text-[#F2CE63]">
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                <span>EMPLOYMENT &amp; GLOBAL PLACEMENT</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                Career Opportunities
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-4xl mx-auto font-normal">
                Graduates of this programme are employment-ready for prestigious
                establishments in India and across the world.
              </p>
            </ScrollReveal>

            {/* Career Roles Grid: Compact, modern career pathway cards with role background imagery */}
            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-6xl mx-auto">
              {course.careerOpportunities.map((role, idx) => (
                <StaggerItem
                  key={idx}
                  className="group relative min-h-[155px] sm:min-h-[175px] rounded-2xl overflow-hidden bg-[#00122E] border border-white/15 hover:border-[#F2CE63]/60 p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
                >
                  <Image
                    src={getRoleImage(role)}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#00122E]/95 via-[#00153D]/65 to-[#00122E]/35 group-hover:via-[#00153D]/55 transition-colors"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <div className="w-7 h-7 rounded-lg bg-[#00153D]/80 backdrop-blur-sm border border-[#F2CE63]/40 flex items-center justify-center group-hover:gold-metallic group-hover:text-[#00153D] transition-colors">
                      {getRoleIcon(role, idx)}
                    </div>
                    <span className="text-[10px] font-bold text-white/70 group-hover:text-[#F2CE63] transition-colors">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#F2CE63] transition-colors leading-snug drop-shadow-sm">
                      {role}
                    </h3>
                    <span className="text-[10px] text-white/75 block mt-0.5">
                      Employment Ready
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Progression Callout */}
            {course.careerProgression && (
              <ScrollReveal
                variant="fade-up"
                delay={0.1}
                className="rounded-[32px] bg-gradient-to-r from-[#00153D] to-[#022653] p-6 sm:p-7 border border-white/20 flex flex-col md:flex-row items-center justify-between gap-6"
              >
                <div className="space-y-2 text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#F2CE63]">
                    <TrendingUp className="w-4 h-4" aria-hidden="true" />
                    <span>Long-Term Growth Pathway</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Career Progression
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 max-w-3xl leading-relaxed">
                    {course.careerProgression}
                  </p>
                </div>

                <Link
                  href={`/enroll?course=${course.id}`}
                  className="flex-shrink-0 inline-flex items-center gap-2 gold-shine hover:brightness-105 text-[#00153D] font-black text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg transition-all active:scale-95"
                >
                  <span>Begin Your Journey</span>
                  <AnimatedArrow size={14} />
                </Link>
              </ScrollReveal>
            )}
          </div>
        </section>

        {/* 7. Who Should Apply & Why Choose EEA Goa */}
        <section className="py-10 sm:py-14 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Who Should Apply */}
              <ScrollReveal
                variant="fade-up"
                className="rounded-[32px] bg-[#FAF9FD] border border-slate-200/90 p-6 sm:p-7 space-y-6"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-black text-[#022653]">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>ADMISSIONS ELIGIBILITY</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                    Who Should Apply?
                  </h3>
                  <p className="text-sm text-slate-600 font-normal">
                    This programme has been designed for ambitious individuals
                    seeking high-impact culinary &amp; hospitality careers.
                  </p>
                </div>

                <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
                  {course.whoShouldApply.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#00153D]/15 text-[#022653] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-bold text-slate-500">
                    Minimum Qualification:{" "}
                    <span className="text-slate-900">{course.eligibility}</span>
                  </p>
                </div>
              </ScrollReveal>

              {/* Why Choose Excellence Education Academy Goa */}
              <ScrollReveal
                variant="fade-up"
                delay={0.1}
                className="rounded-[32px] bg-gradient-to-br from-[#022653] to-[#00153D] text-white p-6 sm:p-7 shadow-xl space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 border border-white/30 text-xs font-black text-[#F2CE63]">
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WHY EXCELLENCE EDUCATION ACADEMY</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    Study in Goa with International Exposure
                  </h3>
                  <p className="text-base sm:text-lg text-white/95 leading-relaxed font-normal">
                    {course.whyChooseEEA}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/20 space-y-4">
                  <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-white/90">
                    <MapPin className="w-4 h-4 text-[#F2CE63] flex-shrink-0" />
                    <span>
                      Excellence Education Academy, Near Goa Beach &amp; Luxury
                      Resorts Hub
                    </span>
                  </div>

                  <Link
                    href={`/enroll?course=${course.id}`}
                    className="inline-flex items-center gap-2 gold-shine hover:brightness-105 text-[#00153D] font-black text-sm px-7 py-3.5 rounded-full shadow-lg transition-all active:scale-95"
                  >
                    <span>Apply Now for Next Batch</span>
                    <AnimatedArrow size={14} />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 8. Direct Admissions Fast Form CTA */}
        <section className="py-10 sm:py-14 bg-gradient-to-b from-[#FAF9FD] to-white border-b border-slate-200/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <ScrollReveal
              variant="fade-up"
              className="rounded-[36px] bg-white border-2 border-[#022653]/25 p-8 sm:p-12 shadow-[0_20px_50px_rgba(2,38,83,0.1)] text-center space-y-8"
            >
              <div className="max-w-4xl mx-auto space-y-3">
                <span className="text-xs font-black uppercase tracking-widest text-[#022653]">
                  ADMISSIONS OPEN • LIMITED SEATS PER BATCH
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
                  Start Your Enrollment for {course.shortTitle}
                </h2>
                <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                  Join students building world-class culinary and hospitality
                  careers with CTH-UK certification at Excellence Education
                  Academy Goa.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href={`/enroll?course=${course.id}`}
                  className="inline-flex items-center gap-2.5 bg-[#00153D] hover:bg-[#00153D] text-white font-black text-sm sm:text-base px-9 py-4 rounded-full shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  <span>Complete Online Enrollment</span>
                  <AnimatedArrow size={16} />
                </Link>

                <a
                  href="tel:+919607622999"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-black text-sm sm:text-base px-7 py-4 rounded-full shadow-sm transition-all hover:-translate-y-0.5 active:scale-95"
                >
                  <Phone
                    className="w-4 h-4 text-[#022653]"
                    aria-hidden="true"
                  />
                  <span>Call +91 96076 22999</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 9. Related Other Programs */}
        <section className="py-10 sm:py-14 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            <ScrollReveal
              variant="fade-up"
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-[#022653]">
                  EXPLORE ALTERNATIVE PATHWAYS
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight mt-1">
                  Other Popular Programs
                </h2>
              </div>

              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 text-sm font-black text-[#022653] hover:text-[#001B3F] transition-colors"
              >
                <span>View All Courses</span>
                <AnimatedArrow size={14} />
              </Link>
            </ScrollReveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {relatedCourses.map((rel) => (
                <StaggerItem
                  key={rel.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-[#022653]/50 transition-all duration-300 flex flex-col justify-between group"
                >
                  <Link
                    href={`/courses/${rel.slug}`}
                    className="block cursor-pointer"
                  >
                    <div className="relative w-full aspect-[16/10] bg-slate-100 overflow-hidden">
                      <Image
                        src={rel.image}
                        alt={rel.imageAlt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute top-3 left-3 gold-metallic text-[#00153D] px-3 py-0.5 rounded-full text-[11px] font-black shadow-sm">
                        {rel.level}
                      </div>
                      <div className="absolute top-3 right-3 bg-white/95 text-slate-900 px-3 py-0.5 rounded-full text-[11px] font-black shadow-sm">
                        {rel.shortDuration}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-black text-slate-950 tracking-tight group-hover:text-[#022653] transition-colors leading-snug">
                        {rel.shortTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {rel.description}
                      </p>
                    </div>
                  </Link>

                  <div className="p-6 pt-0 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3.5">
                    <Link
                      href={`/courses/${rel.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1 text-xs font-black bg-[#EEF2F9] text-[#022653] hover:bg-[#D7E2FF] py-2 px-3 rounded-full transition-colors"
                    >
                      <span>View</span>
                      <AnimatedArrow size={11} boxClassName="h-3 w-3" />
                    </Link>

                    <Link
                      href={`/enroll?course=${rel.id}`}
                      className="w-full inline-flex items-center justify-center gap-1 text-xs font-black bg-[#00153D] text-white hover:bg-[#00153D] py-2 px-3 rounded-full transition-colors"
                    >
                      <span>Enroll</span>
                      <AnimatedArrow size={11} boxClassName="h-3 w-3" />
                    </Link>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

      </main>

    </div>
  );
}
