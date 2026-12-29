import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GallerySection from "@/components/GallerySection";
import AccreditationBanner from "@/components/AccreditationBanner";
import { buildPageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Culinary & Bakery Training Kitchen Gallery in Goa | Excellence Education Academy",
  description:
    "Explore our commercial training kitchens, bakery labs, live practicals, and campus inauguration highlights at Excellence Education Academy in Alto Porvorim, Goa.",
  path: "/gallery",
  keywords: [
    "Excellence Education Academy gallery",
    "culinary training kitchen Goa",
    "patisserie lab Goa",
    "hospitality student practicals Goa",
  ],
  image: "/eea-gallary/eea-gallary2.jpg",
  imageAlt: "Commercial Hot Kitchen at Excellence Education Academy Goa",
});

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
      />
      <Header />

      <main className="flex-grow">
        <PageHero
          breadcrumbLabel="Gallery"
          eyebrow="EXCELLENCE EDUCATION ACADEMY • GOA CAMPUS"
          title="Campus"
          highlight="Gallery"
          subtitle="Step inside our commercial training kitchens, bakery laboratories, live dining service, and inauguration milestones in Alto Porvorim, Goa."
        />

        <GallerySection showMosaic showAllByDefault />

        <AccreditationBanner />
      </main>

      <Footer />
    </div>
  );
}
