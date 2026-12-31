import { Nav, Shell } from "@/components/hero-previews/kit";
import EnquiryHero from "@/components/EnquiryHero";

export default function Hero9() {
  return (
    <Shell n={9} className="min-h-svh bg-[#EEF2F9] pb-16">
      <Nav tone="light" variant="pill" className="!max-w-5xl" />
      <EnquiryHero />
    </Shell>
  );
}
