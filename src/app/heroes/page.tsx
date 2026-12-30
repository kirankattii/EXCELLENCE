import type { Metadata } from "next";
import Gallery from "@/components/hero-previews/Gallery";

export const metadata: Metadata = {
  title: "Hero options | Excellence Education Academy",
  robots: { index: false, follow: false },
};

export default function HeroesIndexPage() {
  return <Gallery />;
}
