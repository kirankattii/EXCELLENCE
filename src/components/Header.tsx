"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
} from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 25);
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      const clickedDropdown = dropdownRef.current?.contains(target);
      const clickedToggle = toggleButtonRef.current?.contains(target);
      if (!clickedDropdown && !clickedToggle) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300 pointer-events-none flex justify-center px-3 sm:px-6">
      {/* Floating Navbar with balanced height */}
      <nav
        className={`w-full flex items-center justify-between pointer-events-auto transition-all duration-300 ease-out relative ${
          isScrolled
            ? "max-w-[1260px] mt-2 sm:mt-2.5 h-14 sm:h-[58px] md:h-[62px] pl-1.5 sm:pl-2 pr-2.5 sm:pr-3 rounded-full bg-white/90 backdrop-blur-xl shadow-[0_12px_36px_-10px_rgba(0,21,61,0.14)] border border-slate-200/80 text-slate-900"
            : "max-w-[1380px] mt-2 sm:mt-4 h-14 sm:h-[58px] md:h-[62px] pl-1.5 sm:pl-2 pr-2.5 sm:pr-3 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white shadow-sm"
        }`}
        aria-label="Main Navigation"
      >
        {/* Brand Logo & Name + CTH Accreditation */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer shrink-0"
            aria-label="Excellence Education Academy"
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 md:w-13 md:h-13 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Excellence Education Academy Crest"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
              <span
                className={`font-black text-base sm:text-lg md:text-xl tracking-tight leading-none transition-colors ${
                  isScrolled ? "text-slate-950" : "text-white"
                }`}
              >
                Excellence
              </span>
              <span
                className={`text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-wider mt-0.5 transition-colors leading-none ${
                  isScrolled ? "text-slate-500" : "text-white/80"
                }`}
              >
                Education Academy
              </span>
            </div>
          </Link>

          <span
            className={`text-lg sm:text-xl font-light select-none leading-none transition-colors ${
              isScrolled ? "text-slate-300" : "text-white/50"
            }`}
            aria-hidden="true"
          >
            |
          </span>

          <div className="inline-flex items-center bg-white px-2 sm:px-2.5 py-1 rounded-lg border border-slate-200/80 shadow-xs flex-shrink-0">
            <Image
              src="/cth-logo2.png"
              alt="CTH - Confederation of Tourism & Hospitality"
              width={140}
              height={42}
              className="h-5 sm:h-6 md:h-7 w-auto object-contain"
              priority
            />
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div
          className={`hidden lg:flex items-center gap-5 xl:gap-7 text-[14px] font-semibold transition-colors ${
            isScrolled ? "text-slate-700" : "text-white/90"
          }`}
        >
          <Link
            href="/"
            className={`transition-colors py-1 ${
              isScrolled ? "hover:text-[#022653]" : "hover:text-white"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`transition-colors py-1 ${
              pathname === "/about"
                ? isScrolled
                  ? "text-[#022653] font-bold"
                  : "text-[#FFD25E] font-bold"
                : isScrolled
                  ? "hover:text-[#022653]"
                  : "hover:text-white"
            }`}
          >
            About
          </Link>

          <Link
            href="/courses"
            className={`transition-colors py-1 ${
              pathname === "/courses"
                ? isScrolled
                  ? "text-[#022653] font-bold"
                  : "text-[#FFD25E] font-bold"
                : isScrolled
                  ? "hover:text-[#022653]"
                  : "hover:text-white"
            }`}
          >
            Courses
          </Link>

          <Link
            href="/gallery"
            className={`transition-colors py-1 ${
              pathname === "/gallery"
                ? isScrolled
                  ? "text-[#022653] font-bold"
                  : "text-[#FFD25E] font-bold"
                : isScrolled
                  ? "hover:text-[#022653]"
                  : "hover:text-white"
            }`}
          >
            Gallery
          </Link>
          <Link
            href="/blogs"
            className={`transition-colors py-1 ${
              pathname?.startsWith("/blogs")
                ? isScrolled
                  ? "text-[#022653] font-bold"
                  : "text-[#FFD25E] font-bold"
                : isScrolled
                  ? "hover:text-[#022653]"
                  : "hover:text-white"
            }`}
          >
            Blogs
          </Link>
          {/* <Link
            href="/why-us"
            className={`transition-colors py-1 ${
              pathname === "/why-us"
                ? isScrolled
                  ? "text-[#022653] font-bold"
                  : "text-[#FFD25E] font-bold"
                : isScrolled
                  ? "hover:text-[#022653]"
                  : "hover:text-white"
            }`}
          >
            Why Us
          </Link> */}
          <Link
            href="/contact"
            className={`transition-colors py-1 ${
              pathname === "/contact"
                ? isScrolled
                  ? "text-[#022653] font-bold"
                  : "text-[#FFD25E] font-bold"
                : isScrolled
                  ? "hover:text-[#022653]"
                  : "hover:text-white"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:+918329208271"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full font-bold text-xs transition-colors ${
              isScrolled
                ? "text-slate-700 border border-slate-200 hover:bg-slate-50"
                : "text-white/95 border border-white/30 hover:bg-white/15"
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-[#FFD25E]" />
            <span>+91 8329208271</span>
          </a>

          {/* Electric Lime Pill Button: Strictly hidden on mobile, visible on sm+ */}
          <Link
            href="/enroll"
            className="hidden sm:inline-flex items-center gap-1.5 px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFD25E] hover:bg-[#EDC14F] text-[#00153D] font-black text-xs sm:text-sm shadow-[0_4px_16px_rgba(255,210,94,0.45)] hover:shadow-[0_6px_22px_rgba(255,210,94,0.55)] transition-all active:scale-95 hover:scale-105"
          >
            <span>Apply Now</span>
            <div className="w-4 h-4 rounded-full bg-[#00153D] flex items-center justify-center overflow-hidden">
              <AnimatedArrow
                size={11}
                boxClassName="h-3.5 w-3.5"
                className="text-[#FFD25E]"
              />
            </div>
          </Link>

          {/* Mobile menu toggle */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`lg:hidden p-2 rounded-full transition-colors focus-visible:outline-2 ${
              isScrolled
                ? "text-[#022653] bg-[#EEF2F9] border border-[#022653]/25 hover:bg-[#D7E2FF] focus-visible:outline-[#022653]"
                : "text-white bg-white/15 border border-white/25 hover:bg-white/25 focus-visible:outline-white"
            }`}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              ref={dropdownRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden absolute top-full left-0 right-0 mt-2 bg-white rounded-3xl border border-slate-200 shadow-2xl p-5 space-y-4 text-slate-900"
            >
              <div className="flex flex-col space-y-2 text-sm font-semibold text-slate-700">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  About Us
                </Link>
                <Link
                  href="/courses"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Courses Offered
                </Link>
                <Link
                  href="/gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Campus Gallery
                </Link>
                <Link
                  href="/blogs"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Industry Blogs
                </Link>
                {/* <Link
                  href="/why-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Why Join Us
                </Link> */}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Contact Us
                </Link>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <a
                  href="tel:+918329208271"
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-slate-700 border border-slate-200 rounded-full hover:bg-slate-50"
                >
                  <Phone className="w-3.5 h-3.5 text-[#022653]" />
                  <span>Call: +91 8329208271</span>
                </a>
                <Link
                  href="/enroll"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-[#FFD25E] text-[#00153D] font-black text-xs py-3 rounded-full shadow-md hover:bg-[#EDC14F]"
                >
                  <span>Apply / Enroll Now</span>
                  <AnimatedArrow size={15} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
