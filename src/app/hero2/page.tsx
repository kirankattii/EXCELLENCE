import { Nav, Shell } from "@/components/hero-previews/kit";
import LondonHero from "@/components/LondonHero";

export default function Hero2() {
  return (
    <Shell n={2} className="bg-[#00122E]">
      <div className="absolute inset-x-0 top-0 z-30">
        <Nav variant="pill" />
      </div>
      <LondonHero preview />
    </Shell>
  );
}
