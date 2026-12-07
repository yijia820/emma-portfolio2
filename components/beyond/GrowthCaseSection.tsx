"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { siteContent } from "@/content/siteContent";

type GrowthCase = (typeof siteContent)["zh"]["beyondResume"]["growthCase"];
type GrowthSection = GrowthCase["sections"][number];

type GrowthCaseSectionProps = {
  content: GrowthCase;
  locale: Locale;
};

const TRACK_GAP = 24;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const RULED_PAPER = {
  backgroundImage:
    "repeating-linear-gradient(180deg, rgba(143,160,138,0.08) 0px, rgba(143,160,138,0.08) 1px, transparent 1px, transparent 34px)",
};

function MaterialsToggle({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-7">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-full border border-[rgba(143,160,138,0.32)] bg-[rgba(255,253,249,0.72)] px-4 py-2 text-xs font-semibold tracking-wide text-[var(--color-sage-deep)] transition-all duration-300 hover:border-[rgba(143,160,138,0.6)] hover:text-[var(--color-ink)]"
      >
        <span className="size-1.5 rounded-full bg-[var(--color-sage)]" aria-hidden />
        {label}
        <ChevronDown
          className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="materials"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: EASE }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function GrowthCaseSection({ content, locale }: GrowthCaseSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(content.sections[0]?.number ?? null);
  const [materials, setMaterials] = useState<Record<string, boolean>>({});
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const labels = {
    notes: locale === "zh" ? "项目手记" : "Field notes",
    chapters: locale === "zh" ? "五个问题 · 一次复盘" : "Five questions, one review",
    chapterUnit: locale === "zh" ? "章" : "Ch",
    prev: locale === "zh" ? "上一张" : "Previous card",
    next: locale === "zh" ? "下一张" : "Next card",
  };

  const toggleMaterials = (key: string) =>
    setMaterials((prev) => ({ ...prev, [key]: !prev[key] }));

  const cardStep = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    return (first?.clientWidth ?? 400) + TRACK_GAP;
  };

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * cardStep(),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const amount = cardStep();
    setIndex(Math.max(0, Math.min(content.sections.length - 1, Math.round(track.scrollLeft / amount))));
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || event.pointerType !== "mouse") return;
    if ((event.target as HTMLElement).closest("button, a")) return;

    const startX = event.clientX;
    const startLeft = track.scrollLeft;
    const previousSnap = track.style.scrollSnapType;
    track.style.scrollSnapType = "none";
    track.style.cursor = "grabbing";

    const onMove = (moveEvent: PointerEvent) => {
      track.scrollLeft = startLeft - (moveEvent.clientX - startX);
    };
    const onUp = () => {
      track.style.scrollSnapType = previousSnap;
      track.style.cursor = "";
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const renderMaterials = (section: GrowthSection) => {
    if (section.number === "02") {
      return (
        <MaterialsToggle
          label={content.materialsLabel}
          open={Boolean(materials.works)}
          onToggle={() => toggleMaterials("works")}
        >
          <div className="pt-6">
            <p className="label-small">{content.works.title}</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {content.works.items.map((work) => (
                <figure key={work.title}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px] border border-[rgba(143,160,138,0.3)] bg-[rgba(255,253,249,0.55)]">
                    <img
                      src={work.image}
                      alt={work.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-1.5 rounded-[10px] border border-[rgba(255,255,255,0.35)]"
                    />
                  </div>
                  <figcaption className="mt-3 space-y-1.5">
                    <span className="block text-sm font-medium leading-snug text-[var(--color-ink)]">
                      {work.title}
                    </span>
                    <span className="block text-xs leading-5 text-[rgba(122,113,99,0.92)]">
                      {work.format}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </MaterialsToggle>
      );
    }

    if (section.number === "03") {
      return (
        <MaterialsToggle
          label={content.materialsLabel}
          open={Boolean(materials.data)}
          onToggle={() => toggleMaterials("data")}
        >
          <div className="space-y-4 pt-6">
            <div className="rounded-[18px] border border-[rgba(143,160,138,0.2)] bg-[rgba(255,252,248,0.75)] p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--color-ink)]">{content.data.label}</p>
                <p className="text-xs text-[rgba(122,113,99,0.9)]">{content.data.note}</p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-5">
                {content.data.metrics.map((metric) => (
                  <div key={metric.label} className="border-t border-[rgba(143,160,138,0.24)] pt-2.5">
                    <p className="font-sans text-[1.35rem] font-semibold leading-none tabular-nums text-[var(--color-ink)]">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-[rgba(122,113,99,0.92)]">{metric.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-6 text-[rgba(122,113,99,0.9)]">{content.data.footnote}</p>
            </div>

            <div className="rounded-[16px] border border-[var(--color-border)] bg-[rgba(255,255,255,0.55)] px-5 py-4">
              <p className="label-small">{content.overall.label}</p>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-7 gap-y-2">
                {content.overall.metrics.map((metric) => (
                  <div key={metric.label} className="flex items-baseline gap-2">
                    <span className="font-sans text-lg font-semibold tabular-nums text-[var(--color-ink)]">
                      {metric.value}
                    </span>
                    <span className="text-xs text-[rgba(122,113,99,0.92)]">{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MaterialsToggle>
      );
    }

    if (section.number === "05") {
      return (
        <a
          href={content.sop.href}
          target="_blank"
          rel="noreferrer"
          className="group/sop mt-7 inline-flex items-center gap-2 border-b border-[rgba(143,160,138,0.4)] pb-1 text-sm font-medium text-[var(--color-sage-deep)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
        >
          {content.sop.label}
          <ArrowRight className="size-4 transition-transform group-hover/sop:translate-x-0.5" aria-hidden />
        </a>
      );
    }

    return null;
  };

  const renderParagraphs = (section: GrowthSection) => (
    <div className="space-y-4">
      {section.paragraphs.map((paragraph, i) => (
        <p key={i} className="text-[15px] leading-8 text-[rgba(58,52,46,0.82)]">
          {paragraph}
        </p>
      ))}
    </div>
  );

  return (
    <section id="growth-case" className="relative mt-20 scroll-mt-24 md:mt-28">
      {/* Overview — the cover of the field journal */}
      <div className="card-soft relative rounded-[30px] p-6 md:p-10">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-1.5 bg-[linear-gradient(180deg,rgba(143,160,138,0.34),rgba(227,204,166,0.34),transparent)] md:block"
        />
        <span className="absolute right-7 top-7 hidden rotate-6 rounded-full border border-[rgba(143,160,138,0.36)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-sage-deep)] md:inline-block">
          {labels.notes}
        </span>

        <p className="section-kicker">{content.eyebrow}</p>
        <h2 className="serif-heading mt-5 max-w-3xl text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-tight text-[var(--color-ink)]">
          {content.title}
        </h2>
        <div className="mt-5 h-px w-full max-w-md bg-[linear-gradient(90deg,rgba(143,160,138,0.4),transparent)]" />
        <p className="mt-5 max-w-2xl text-base leading-8 muted-text md:text-lg">{content.subtitle}</p>

        <div className="mt-8 flex flex-col gap-2 border-l-2 border-[rgba(143,160,138,0.4)] pl-5">
          <span className="label-small">{content.role.label}</span>
          <p className="max-w-2xl text-sm leading-7 text-[rgba(58,52,46,0.85)] md:text-[15px]">
            {content.role.value}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 md:grid-cols-4">
          {content.coreMetrics.map((metric) => (
            <div key={metric.label} className="border-t border-[rgba(143,160,138,0.3)] pt-3.5">
              <p className="font-sans text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-none tabular-nums text-[var(--color-ink)]">
                {metric.value}
              </p>
              <p className="mt-2.5 text-xs tracking-wide text-[rgba(122,113,99,0.92)]">{metric.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-7 text-xs leading-6 text-[rgba(122,113,99,0.9)]">{content.coreMetricsNote}</p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <span
            aria-hidden
            className="hidden h-px flex-1 bg-[linear-gradient(90deg,transparent,rgba(143,160,138,0.34))] md:block"
          />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="group/cta relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[rgba(143,160,138,0.3)] bg-[linear-gradient(135deg,#8fa08a,#a4b49e)] px-7 py-3.5 text-[15px] font-semibold text-[#fffdfa] shadow-[0_14px_30px_rgba(143,160,138,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_rgba(143,160,138,0.36)]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.32),transparent_46%)] opacity-70"
            />
            <span className="relative">{open ? content.collapseLabel : content.expandLabel}</span>
            <ChevronDown
              className={`relative size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              aria-hidden
            />
          </button>
          <span
            aria-hidden
            className="hidden h-px flex-1 bg-[linear-gradient(270deg,transparent,rgba(143,160,138,0.34))] md:block"
          />
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="review"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <div
              className="relative mt-6 rounded-[26px] border border-[var(--color-border)] bg-[rgba(255,253,249,0.5)] p-5 md:p-8"
              style={RULED_PAPER}
            >
              {/* Desktop horizontal review */}
              <div className="hidden md:block">
                <div className="mb-5 flex items-center justify-between gap-6">
                  <p className="label-small">{labels.chapters}</p>
                  <div className="flex items-center gap-4">
                    <span className="font-sans text-xs tabular-nums text-[var(--color-sage-deep)]">
                      {String(index + 1).padStart(2, "0")} / {String(content.sections.length).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        disabled={index === 0}
                        aria-label={labels.prev}
                        className="grid size-9 place-items-center rounded-full border border-[rgba(143,160,138,0.28)] text-[var(--color-sage-deep)] transition-all duration-300 hover:border-[rgba(143,160,138,0.6)] hover:text-[var(--color-ink)] disabled:opacity-30 disabled:hover:border-[rgba(143,160,138,0.28)] disabled:hover:text-[var(--color-sage-deep)]"
                      >
                        <ArrowLeft className="size-4" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        disabled={index === content.sections.length - 1}
                        aria-label={labels.next}
                        className="grid size-9 place-items-center rounded-full border border-[rgba(143,160,138,0.28)] text-[var(--color-sage-deep)] transition-all duration-300 hover:border-[rgba(143,160,138,0.6)] hover:text-[var(--color-ink)] disabled:opacity-30 disabled:hover:border-[rgba(143,160,138,0.28)] disabled:hover:text-[var(--color-sage-deep)]"
                      >
                        <ArrowRight className="size-4" aria-hidden />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mb-6 h-[2px] w-full overflow-hidden bg-[rgba(143,160,138,0.2)]">
                  <motion.span
                    className="block h-full bg-[var(--color-sage)]"
                    animate={{ width: `${((index + 1) / content.sections.length) * 100}%` }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: EASE }}
                  />
                </div>

                <div className="relative">
                  <div
                    ref={trackRef}
                    onScroll={handleScroll}
                    onPointerDown={startDrag}
                    className="flex cursor-grab snap-x snap-mandatory items-start gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {content.sections.map((section) => (
                      <article key={section.number} className="w-[430px] max-w-[80vw] shrink-0 snap-start">
                        <div className="mb-[-1px] inline-flex items-center gap-2 rounded-t-[14px] border border-b-0 border-[var(--color-border)] bg-[rgba(246,240,232,0.92)] px-4 py-2">
                          <span className="serif-heading text-base font-semibold leading-none text-[var(--color-sage-deep)]">
                            {section.number}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[rgba(122,113,99,0.9)]">
                            {labels.chapterUnit}
                          </span>
                        </div>
                        <div className="relative overflow-hidden rounded-b-[22px] rounded-tr-[22px] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,253,249,0.96),rgba(246,240,232,0.86))] p-7 shadow-[0_18px_40px_rgba(58,51,42,0.06)]">
                          <span
                            aria-hidden
                            className="serif-heading pointer-events-none absolute -right-2 -top-6 select-none text-[7rem] leading-none text-[rgba(95,113,91,0.07)]"
                          >
                            {section.number}
                          </span>
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-3 rounded-[16px] border border-[rgba(143,160,138,0.12)]"
                          />
                          <div className="relative">
                            <h3 className="serif-heading text-2xl font-semibold leading-snug text-[var(--color-ink)]">
                              {section.question}
                            </h3>
                            <div className="mt-5">
                              {renderParagraphs(section)}
                              {renderMaterials(section)}
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute inset-y-4 right-0 w-10 bg-[linear-gradient(270deg,rgba(252,249,242,0.9),transparent)] transition-opacity duration-300 ${
                      index === content.sections.length - 1 ? "opacity-0" : "opacity-100"
                    }`}
                  />
                </div>
              </div>

              {/* Mobile folded cards */}
              <div className="space-y-3 md:hidden">
                {content.sections.map((section) => {
                  const isOpen = openSection === section.number;
                  return (
                    <div
                      key={section.number}
                      className="overflow-hidden rounded-[20px] border border-[var(--color-border)] bg-[rgba(255,253,249,0.82)]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenSection(isOpen ? null : section.number)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-4 px-5 py-4 text-left"
                      >
                        <span className="serif-heading text-xl font-semibold text-[rgba(95,113,91,0.55)]">
                          {section.number}
                        </span>
                        <span className="flex-1 text-[15px] font-medium leading-snug text-[var(--color-ink)]">
                          {section.question}
                        </span>
                        <ChevronDown
                          className={`size-4 shrink-0 text-[var(--color-sage-deep)] transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[var(--color-border)] px-5 py-5">
                              {renderParagraphs(section)}
                              {renderMaterials(section)}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
