import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { BookOpen, Compass, Home, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found (404) | Excellence Education Academy – Goa",
  description:
    "The page you are looking for could not be found. Explore our CTH-UK culinary, patisserie, and hospitality programs in Goa.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 bg-gradient-to-b from-slate-50 via-white to-slate-50">
        <div className="max-w-2xl w-full text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E6DEB]/10 border border-[#1E6DEB]/20 text-xs font-black tracking-wider uppercase text-[#175CD3]">
            <span>Error 404 • Page Not Found</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 leading-[1.08]">
              This Page Isn&apos;t on the{" "}
              <span className="text-[#175CD3]">Menu</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
              The link you followed may have moved or no longer exists. Let&apos;s
              get you back to our CTH-UK culinary, patisserie, and hospitality
              programs in Goa.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0A1118] hover:bg-[#162436] text-white font-bold text-sm shadow-lg transition-all"
            >
              <Home className="w-4 h-4 text-[#D4F85A]" aria-hidden="true" />
              <span>Back to Home</span>
              <AnimatedArrow className="w-4 h-4 text-[#D4F85A]" />
            </Link>

            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#175CD3] hover:bg-[#144eb5] text-white font-bold text-sm shadow-lg transition-all"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Explore Courses</span>
            </Link>
          </div>

          <nav
            aria-label="Helpful pages"
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-200 text-left"
          >
            <Link
              href="/enroll"
              className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#175CD3]/40 hover:shadow-md transition-all"
            >
              <p className="text-sm font-bold text-slate-900 group-hover:text-[#175CD3] transition-colors">
                Admissions &amp; Enroll
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Apply for upcoming CTH-UK batches in Alto Porvorim.
              </p>
            </Link>

            <Link
              href="/blogs"
              className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#175CD3]/40 hover:shadow-md transition-all"
            >
              <p className="text-sm font-bold text-slate-900 group-hover:text-[#175CD3] transition-colors inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Culinary Journal</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Guides on French pastry, cruise careers &amp; CTH diplomas.
              </p>
            </Link>

            <Link
              href="/contact"
              className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#175CD3]/40 hover:shadow-md transition-all"
            >
              <p className="text-sm font-bold text-slate-900 group-hover:text-[#175CD3] transition-colors inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Contact Campus</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Speak with our admissions counselors in Goa.
              </p>
            </Link>
          </nav>
        </div>
      </main>

      <Footer />
    </div>
  );
}
