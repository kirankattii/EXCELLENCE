import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import WhyJoinUs from "@/components/WhyJoinUs";
import Stats from "@/components/Stats";
import AccreditationBanner from "@/components/AccreditationBanner";
import { buildPageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Why Choose Our CTH-UK Culinary Institute in Goa | Excellence Education Academy",
  description:
    "Discover why students choose Excellence Education Academy in Goa: CTH-UK accreditation, modern commercial culinary & bakery labs, executive chef faculty, and placement support.",
  path: "/why-us",
  keywords: [
    "best culinary institute in Goa",
    "CTH UK accredited academy Goa",
    "cruise ship placement culinary school",
    "hands on chef training Goa",
  ],
  image: "/eea-gallary/eea-gallary5.jpg",
  imageAlt: "Bakery & Pastry Lab at Excellence Education Academy Goa",
});

export default function WhyUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Why Us", path: "/why-us" },
        ]}
      />
      <Header />

      <main className="flex-grow">
        <PageHero
          breadcrumbLabel="Why Us"
          eyebrow="THE EXCELLENCE EDUCATION ACADEMY ADVANTAGE"
          title="Why Choose"
          highlight="Us"
          subtitle="Hands-on commercial kitchen training, CTH-UK qualifications, and 100% placement support in Goa."
        />

        <WhyJoinUs />
        <Stats />
        <AccreditationBanner />
      </main>

      <Footer />
    </div>
  );
}
