"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BadgeCheck,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  Hash,
  QrCode,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from "@/data/certificates";

type FilterValue = "all" | CertificateCategory;

interface CertificatesShowcaseProps {
  showIndividualGrid?: boolean;
}

type LightboxItem = { kind: "certificate"; index: number };

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

export default function CertificatesShowcase({
  showIndividualGrid = true,
}: CertificatesShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const dialogTitleId = useId();

  const filteredCertificates = useMemo(() => {
    if (activeFilter === "all") return CERTIFICATES;
    return CERTIFICATES.filter((cert) => cert.category === activeFilter);
  }, [activeFilter]);

  const filterTabs: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: "All Diplomas", count: CERTIFICATES.length },
    {
      value: "culinary",
      label: "Culinary Skills",
      count: CERTIFICATES.filter((c) => c.category === "culinary").length,
    },
    {
      value: "patisserie",
      label: "Patisserie & Confectionery",
      count: CERTIFICATES.filter((c) => c.category === "patisserie").length,
    },
  ];

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      setLightbox(null);
      return;
    }

    if (supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      window.setTimeout(() => {
        dialog.removeAttribute("data-closing");
        if (dialog.open) {
          dialog.close();
        }
        setLightbox(null);
      }, 240);
    } else {
      dialog.close();
      setLightbox(null);
    }
  }, []);

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightbox((prev) => {
        if (!prev || prev.kind !== "certificate") return prev;
        const len = filteredCertificates.length;
        if (len === 0) return prev;
        return {
          kind: "certificate",
          index: (prev.index + delta + len) % len,
        };
      });
    },
    [filteredCertificates.length],
  );

  // Open native modal dialog when lightbox state becomes active
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!lightbox || !dialog) return;
    if (!dialog.open) {
      dialog.removeAttribute("data-closing");
      dialog.showModal();
    }
  }, [lightbox]);

  // Sync React state when browser closes dialog (Esc, back gesture, or native closedby="any")
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.removeAttribute("data-closing");
      dialog.returnValue = "";
      setLightbox(null);
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  // Light-dismiss fallback for browsers without native `closedby` support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        closeLightbox();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [closeLightbox]);

  // Left/Right arrow navigation inside certificate lightbox
  useEffect(() => {
    if (!lightbox || lightbox.kind !== "certificate") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, stepLightbox]);

  const activeCertificate: CertificateItem | null =
    lightbox?.kind === "certificate"
      ? (filteredCertificates[lightbox.index] ?? null)
      : null;

  return (
    <section
      id="certificates"
      aria-labelledby={titleId}
      className="py-10 sm:py-14 bg-white border-b border-slate-200/80 relative overflow-hidden"
    >
      {/* Subtle Background Accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[320px] bg-[#00153D]/[0.04] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 space-y-7 sm:space-y-9">
        {/* Section Header */}
        <ScrollReveal
          variant="fade-up"
          className="max-w-5xl mx-auto text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF2F9] border border-[#022653]/20 text-xs font-black text-[#022653] shadow-xs">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            <span>OFFICIAL UK DIPLOMAS AWARDED</span>
          </div>

          <h2
            id={titleId}
            className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950"
          >
            Real CTH (UK) Diplomas.{" "}
            <span className="text-[#022653]">Verified Globally.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl mx-auto font-normal">
            Every graduate from our Goa campus receives an authentic,
            Ofqual-regulated diploma issued directly by the Confederation of
            Tourism &amp; Hospitality (UK) with AuthentiQual QR verification.
          </p>
        </ScrollReveal>

        {showIndividualGrid && (
          <>
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                  Graduate Diploma Showcase
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Click any diploma to inspect full verification details and
                  Ofqual registration numbers.
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter diplomas by program"
              >
                {filterTabs.map((tab) => {
                  const isActive = activeFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(tab.value)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                        isActive
                          ? "bg-[#00153D] text-white shadow-[0_6px_18px_rgba(2,38,83,0.28)]"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-white text-slate-600"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Card Responsive Diploma Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredCertificates.map((cert, index) => (
                <article
                  key={cert.id}
                  className="group bg-[#FAF9FD] rounded-[28px] p-3.5 border border-slate-200/90 card-shadow card-hover hover:border-[#022653]/35 transition-all duration-300 flex flex-col justify-between gap-4"
                >
                  {/* Uncropped A4 Diploma Preview */}
                  <button
                    type="button"
                    onClick={() => setLightbox({ kind: "certificate", index })}
                    className="relative w-full aspect-[1/1.414] rounded-[20px] overflow-hidden bg-white border border-slate-200/80 shadow-xs text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#022653]"
                    aria-label={`Inspect ${cert.qualification} awarded to ${cert.studentName}`}
                  >
                    <Image
                      src={cert.src}
                      alt={cert.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-1.5 group-hover:scale-[1.03] transition-transform duration-500"
                    />

                    {/* Hover Overlay Pill */}
                    <div className="absolute inset-0 bg-[#00153D]/0 group-hover:bg-[#00153D]/20 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-slate-950 text-xs font-black shadow-lg">
                        <Expand
                          className="w-3.5 h-3.5 text-[#022653]"
                          aria-hidden="true"
                        />
                        <span>Inspect Diploma</span>
                      </span>
                    </div>
                  </button>

                  {/* Metadata Footer */}
                  <div className="px-1.5 pb-1 space-y-2.5">
                    <div>
                      <h4 className="text-base font-black text-slate-950 tracking-tight leading-snug">
                        {cert.studentName}
                      </h4>
                      <p className="text-xs font-medium text-slate-600 line-clamp-2 mt-0.5">
                        {cert.qualification}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar
                          className="w-3 h-3 text-[#022653]"
                          aria-hidden="true"
                        />
                        {cert.awardedDate}
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                        <BadgeCheck
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                        Ofqual
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Native Top-Layer <dialog> Lightbox (modern-web-guidance compliant) */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={dialogTitleId}
        className="gallery-lightbox m-auto w-[min(94vw,1060px)] max-h-[92vh] rounded-[28px] bg-[#00153D] text-white border border-white/15 shadow-2xl p-0 overflow-hidden"
      >
        {lightbox && activeCertificate && (
          <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]">
            {/* Left: Certificate Image Stage */}
            <div className="lg:col-span-7 relative bg-[#00122E] flex items-center justify-center p-4 sm:p-6 min-h-[340px] sm:min-h-[480px] lg:min-h-[620px]">
              <Image
                src={activeCertificate.src}
                alt={activeCertificate.alt}
                fill
                sizes="(max-width: 1024px) 94vw, 620px"
                className="object-contain p-3 sm:p-6"
              />

              {/* Prev / Next Controls for Individual Diplomas */}
              {filteredCertificates.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous certificate"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#00153D]/80 hover:bg-[#00153D] text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next certificate"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#00153D]/80 hover:bg-[#00153D] text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
            </div>

            {/* Right: Verification Details Panel */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto bg-[#00153D]">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2CE63]/15 border border-[#F2CE63]/30 text-[11px] font-black text-[#F2CE63]">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ofqual Regulated • UK</span>
                  </div>

                  <button
                    type="button"
                    onClick={closeLightbox}
                    autoFocus
                    aria-label="Close certificate preview"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-[#F2CE63] uppercase tracking-wider">
                      {activeCertificate.categoryLabel}
                    </p>
                    <h2
                      id={dialogTitleId}
                      className="text-2xl font-black tracking-tight text-white mt-1"
                    >
                      {activeCertificate.studentName}
                    </h2>
                    <p className="text-sm text-slate-300 mt-1">
                      {activeCertificate.qualification}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-white/5 border border-white/10 p-4 text-xs">
                    <div>
                      <dt className="text-slate-400 font-medium">
                        Certificate No
                      </dt>
                      <dd className="text-white font-bold mt-0.5 inline-flex items-center gap-1">
                        <Hash
                          className="w-3 h-3 text-[#F2CE63]"
                          aria-hidden="true"
                        />
                        {activeCertificate.certificateNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400 font-medium">
                        Student Number
                      </dt>
                      <dd className="text-white font-bold mt-0.5">
                        {activeCertificate.studentNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400 font-medium">
                        Ofqual Qual No
                      </dt>
                      <dd className="text-white font-bold mt-0.5">
                        {activeCertificate.ofqualNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400 font-medium">
                        Date Awarded
                      </dt>
                      <dd className="text-white font-bold mt-0.5">
                        {activeCertificate.awardedDate}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex items-start gap-2.5 text-xs text-slate-300 bg-[#00153D]/15 border border-[#022653]/30 rounded-xl p-3.5">
                    <QrCode
                      className="w-4 h-4 text-[#F2CE63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Verified via{" "}
                      <strong className="text-white">
                        AuthentiQual.com
                      </strong>{" "}
                      and regulated by Ofqual (register.ofqual.gov.uk).
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={
                    activeCertificate
                      ? `/courses/${activeCertificate.courseSlug}`
                      : "/courses"
                  }
                  onClick={closeLightbox}
                  className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#F5D266] via-[#E5B73B] to-[#C9961A] hover:from-[#F8DC7C] hover:to-[#DAB040] text-[#00153D] font-black text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors"
                >
                  <span>
                    {activeCertificate
                      ? "Explore This Program"
                      : "Explore All Programs"}
                  </span>
                  <AnimatedArrow size={14} className="text-[#00153D]" />
                </Link>

                {lightbox.kind === "certificate" && (
                  <span className="text-xs font-bold text-slate-400">
                    {lightbox.index + 1} / {filteredCertificates.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
