import { Nav, Shell } from "@/components/hero-previews/kit";
import CoursesHero from "@/components/CoursesHero";

export default function Hero4() {
  return (
    <Shell n={4} className="flex min-h-svh flex-col bg-[#00122E]">
      <Nav />
      <CoursesHero />
    </Shell>
  );
}
