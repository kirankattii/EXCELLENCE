"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Eye, EyeOff, LayoutGrid, Menu, X } from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { GRADUATES, HERO_OPTIONS } from "@/data/heroOptions";
import { jakarta } from "./fonts";
import { vars } from "./vars";
import "./previews.css";


const NAV = [["Home", "/"], ["About", "/about"], ["Courses", "/courses"], ["Gallery", "/gallery"], ["Blogs", "/blogs"], ["Contact", "/contact"]];

export function HideSiteChrome() {
  return (
    <>
      <meta name="robots" content="noindex, nofollow" />
      <style>{"body:has(main.hp:not([style*='none'])) > header, body:has(main.hp:not([style*='none'])) > footer { display: none !important; }"}</style>
    </>
  );
}

function ReviewBar({ n }: { n: number }) {
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const total = HERO_OPTIONS.length;
  const btn = "grid size-8 shrink-0 place-items-center rounded-full hover:bg-white/15";
  return (
    <div data-review className="fixed right-3 bottom-3 z-[90] flex items-center rounded-full border border-white/20 bg-[#00122E]/90 p-1 font-sans text-xs font-semibold text-white shadow-xl backdrop-blur-xl">
      {!hidden && (
        <>
          <Link href="/heroes" aria-label="All hero options" className={btn}><LayoutGrid size={15} /></Link>
          <Link href={`/hero${n === 1 ? total : n - 1}`} aria-label="Previous option" className={btn}><ChevronLeft size={16} /></Link>
          <select aria-label="Choose hero option" value={n} onChange={(e) => router.push(`/hero${e.target.value}`)} className="w-32 bg-transparent py-1 sm:w-40">
            {HERO_OPTIONS.map((o) => <option key={o.n} value={o.n} className="text-black">{o.n}. {o.name}</option>)}
          </select>
          <Link href={`/hero${(n % total) + 1}`} aria-label="Next option" className={btn}><ChevronRight size={16} /></Link>
        </>
      )}
      <button type="button" onClick={() => setHidden(!hidden)} aria-label={hidden ? "Show review controls" : "Hide review controls"} className={btn}>
        {hidden ? <Eye size={15} /> : <EyeOff size={15} />}
      </button>
    </div>
  );
}

export function Shell({ n, className = "", children }: { n: number; className?: string; children: ReactNode }) {
  return (
    <main className={`hp relative flex-grow overflow-hidden ${jakarta.className} ${className}`}>
      <HideSiteChrome />
      {children}
      <ReviewBar n={n} />
    </main>
  );
}

export function Nav({ tone = "dark", variant = "plain", className = "" }: { tone?: "dark" | "light"; variant?: "plain" | "pill" | "line" | "block"; className?: string }) {
  const [open, setOpen] = useState(false);
  const dark = tone === "dark";
  const frame = {
    plain: "",
    pill: dark ? "rounded-full bg-[#00122E]/40 backdrop-blur-xl ring-1 ring-white/15 pl-3 pr-2" : "rounded-full bg-white/85 backdrop-blur-xl shadow-[0_10px_40px_-12px_rgba(0,21,61,.25)] pl-3 pr-2",
    line: dark ? "border-b border-white/20" : "border-b border-[#00153D]/15",
    block: "rounded-xl bg-[#00153D] pl-3 pr-2",
  }[variant];
  const cta = dark ? "bg-[#F2CE63] text-[#00153D] hover:bg-[#FFDF96]" : "bg-[#00153D] text-white hover:bg-[#10305D]";
  return (
    <header className={`relative z-40 mx-auto w-full max-w-[1600px] px-4 pt-3 sm:px-8 ${dark ? "text-white" : "text-[#00153D]"} ${className}`}>
      <nav aria-label="Main navigation" className={`flex h-16 items-center justify-between gap-4 ${frame}`}>
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <Image src="/logo.png" alt="" width={46} height={46} className="size-10 shrink-0 sm:size-11" />
          <span className="leading-none">
            <span className="block text-base font-extrabold tracking-tight sm:text-lg">Excellence</span>
            <span className="mt-1 block text-[9px] font-semibold tracking-wider uppercase opacity-75">Education Academy</span>
          </span>
          <span className="mx-1 h-8 w-px bg-current opacity-30" />
          <Image src={dark ? "/cth-logo2-white.png" : "/cth-logo2.png"} alt="CTH UK" width={220} height={66} className="h-7 w-auto sm:h-9" />
        </Link>
        <div className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {NAV.map(([l, h]) => <Link key={h} href={h} className="opacity-85 transition-opacity hover:opacity-100 hover:underline underline-offset-8">{l}</Link>)}
        </div>
        <Link href="/enroll" className={`hidden px-5 py-2.5 text-sm font-bold transition-colors lg:block ${variant === "line" || variant === "block" ? "rounded-md" : "rounded-full"} ${cta}`}>Apply now</Link>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-current/30 lg:hidden">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open && (
        <div className="absolute inset-x-4 top-full mt-2 grid rounded-2xl bg-white p-3 text-[#00153D] shadow-2xl lg:hidden">
          {NAV.map(([l, h]) => <Link key={h} href={h} className="rounded-lg px-4 py-3 font-semibold hover:bg-[#EEF2F9]">{l}</Link>)}
          <Link href="/enroll" className="mt-2 rounded-lg bg-[#F2CE63] px-4 py-3 text-center font-bold">Apply now</Link>
        </div>
      )}
    </header>
  );
}

const CTA = {
  gold: ["bg-[#F2CE63] text-[#00153D] hover:bg-[#FFDF96]", "bg-[#00153D] text-[#F2CE63]"],
  navy: ["bg-[#00153D] text-white hover:bg-[#10305D]", "bg-[#F2CE63] text-[#00153D]"],
  white: ["bg-white text-[#00153D] hover:bg-[#EEF2F9]", "bg-[#00153D] text-white"],
  glass: ["bg-white/12 text-white ring-1 ring-inset ring-white/30 backdrop-blur-md hover:bg-white/20", ""],
  outline: ["text-[#00153D] ring-1 ring-inset ring-[#00153D]/30 hover:bg-[#00153D]/5", ""],
};

export function Cta({ href, children, kind = "gold", square = false, className = "" }: { href: string; children: ReactNode; kind?: keyof typeof CTA; square?: boolean; className?: string }) {
  const [base, dot] = CTA[kind];
  const r = square ? "rounded-lg" : "rounded-full";
  return (
    <Link href={href} className={`inline-flex h-12 shrink-0 items-center justify-center gap-3 text-sm font-bold whitespace-nowrap transition-colors ${r} ${base} ${dot ? "pr-1.5 pl-6" : "px-6"} ${className}`}>
      {children}
      {dot && <span className={`grid size-9 place-items-center ${square ? "rounded-md" : "rounded-full"} ${dot}`}><AnimatedArrow size={16} /></span>}
    </Link>
  );
}

export function Photo({ src, alt = "", pos = "50% 50%", sizes = "50vw", className = "", preload = false }: { src: string; alt?: string; pos?: string; sizes?: string; className?: string; preload?: boolean }) {
  return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} style={{ objectPosition: pos }} className={`object-cover ${className}`} />;
}

export function Avatars({ ring = "ring-white" }: { ring?: string }) {
  return (
    <div className="flex -space-x-3">
      {GRADUATES.map((g) => (
        <span key={g.name} className={`relative size-10 overflow-hidden rounded-full ring-2 ${ring}`}>
          <Photo src={g.face} alt={g.name} sizes="80px" />
        </span>
      ))}
    </div>
  );
}

export function Seal({ text, className = "", children }: { text: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`relative grid place-items-center rounded-full ${className}`}>
      <svg viewBox="0 0 120 120" className="hp-spin absolute inset-0 size-full" aria-hidden="true">
        <defs><path id="hp-seal" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
        <text fill="currentColor" fontSize="10.5" fontWeight="700"><textPath href="#hp-seal" textLength="284">{text}</textPath></text>
      </svg>
      {children}
    </div>
  );
}

export function Marquee({ children, dur = "40s", reverse = false, className = "" }: { children: ReactNode; dur?: string; reverse?: boolean; className?: string }) {
  return (
    <div className={`hp-pause overflow-hidden ${className}`}>
      <div className={`hp-marquee ${reverse ? "hp-reverse" : ""}`} style={vars({ "--dur": dur })}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true" inert>{children}</div>
      </div>
    </div>
  );
}
