"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type MentorLetterContent = {
  envelopeLabel: string;
  hint: string;
  salutation: string;
  opening: string[];
  standout: string;
  promiseIntro: string;
  promises: {
    title: string;
    body: string[];
  }[];
  closing: string;
  signature: string;
};

type MentorLetterSectionProps = {
  content: MentorLetterContent;
  locale: "zh" | "en";
};

export function MentorLetterSection({ content, locale }: MentorLetterSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const handwritingFont =
    locale === "zh"
      ? '"Kaiti SC", "STKaiti", "KaiTi", "Songti SC", serif'
      : '"Snell Roundhand", "Apple Chancery", "Bradley Hand", "Georgia", serif';

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section id="future-mentor-letter" className="container-shell section-shell relative scroll-mt-24">
      <div className="absolute -left-6 top-8 text-[var(--color-sage)] opacity-20 pointer-events-none">
        <svg width="98" height="98" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M18 66C32 34 57 22 92 28" />
          <path d="M20 86C44 54 73 52 102 59" />
        </svg>
      </div>
      <div className="absolute right-4 top-12 text-[var(--color-accent-warm)] opacity-30 pointer-events-none">
        <svg width="74" height="74" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M50 12L57 38L83 45L57 52L50 78L43 52L17 45L43 38Z" />
        </svg>
      </div>

      <motion.div
        layout
        transition={transition}
        className="relative mx-auto max-w-5xl rounded-[42px] border border-[rgba(143,160,138,0.14)] bg-[linear-gradient(180deg,rgba(255,252,248,0.94),rgba(245,239,230,0.78))] px-6 py-10 shadow-[0_20px_60px_rgba(92,77,62,0.08)] md:px-12 md:py-12"
      >
        <div className="pointer-events-none absolute inset-0 rounded-[42px] bg-[radial-gradient(circle_at_top_left,rgba(227,204,166,0.16),transparent_24%),radial-gradient(circle_at_84%_18%,rgba(143,160,138,0.14),transparent_20%)]" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-5 text-center text-[11px] font-medium uppercase tracking-[0.28em] text-[rgba(88,104,83,0.7)]">
            {content.hint}
          </p>

          <motion.div layout className="relative flex flex-col items-center">
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.article
                  key="letter-paper"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 110, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 80, scale: 0.98 }}
                  transition={transition}
                  className="relative z-20 mb-[-44px] w-full max-w-3xl rounded-[28px] border border-[rgba(159,139,113,0.2)] bg-[linear-gradient(180deg,rgba(255,252,247,0.98),rgba(250,243,234,0.95))] px-7 pb-10 pt-9 shadow-[0_24px_80px_rgba(101,82,63,0.12)] md:px-12 md:pb-12 md:pt-11"
                >
                  <div className="pointer-events-none absolute inset-[10px] rounded-[22px] border border-[rgba(170,149,122,0.12)]" />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[28px] opacity-[0.38]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(173,149,119,0.13) 31px, rgba(173,149,119,0.13) 32px)",
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.09] mix-blend-multiply" />
                  <div className="pointer-events-none absolute left-6 top-0 h-full w-px bg-[rgba(193,122,102,0.18)] md:left-10" />

                  <div className="relative z-10 pl-5 md:pl-8">
                    <div className="flex items-start justify-between gap-4 border-b border-[rgba(159,139,113,0.14)] pb-5">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.24em] text-[rgba(88,104,83,0.72)]">
                          {locale === "zh" ? "一封信" : "A Letter"}
                        </p>
                        <p
                          className="mt-3 text-[clamp(1.55rem,2.2vw,2.05rem)] leading-[1.7] text-[var(--color-ink)]"
                          style={{ fontFamily: handwritingFont }}
                        >
                          {content.salutation}
                        </p>
                      </div>
                      <div className="rounded-full border border-[rgba(159,139,113,0.18)] bg-[rgba(255,250,244,0.9)] px-4 py-2 text-[11px] tracking-[0.22em] text-[rgba(120,97,74,0.72)] shadow-sm">
                        {locale === "zh" ? "HOME LETTER" : "HOME LETTER"}
                      </div>
                    </div>

                    <div className="mt-7 space-y-6 text-[15.5px] leading-[2.05] tracking-[0.01em] text-[rgba(59,52,45,0.88)] md:text-[16.5px]">
                      {content.opening.map((paragraph, index) => (
                        <p key={`opening-${index}`}>{paragraph}</p>
                      ))}

                      <div className="relative pl-3">
                        <span className="absolute left-0 top-[0.7em] h-px w-8 bg-[rgba(170,149,122,0.28)]" />
                        <p
                          className="inline text-[clamp(1.28rem,2.1vw,1.7rem)] leading-[1.9] text-[rgb(122,89,55)]"
                          style={{ fontFamily: handwritingFont }}
                        >
                          {content.standout}
                        </p>
                      </div>

                      <p>{content.promiseIntro}</p>

                      <div className="space-y-7 pt-2">
                        {content.promises.map((item, index) => (
                          <div
                            key={item.title}
                            className="relative rounded-[22px] border border-[rgba(143,160,138,0.12)] bg-[rgba(255,250,244,0.68)] px-5 py-6 shadow-[0_10px_30px_rgba(99,80,63,0.04)]"
                          >
                            <div className="absolute left-5 top-0 h-full w-[3px] rounded-full bg-[linear-gradient(180deg,rgba(143,160,138,0.55),rgba(227,204,166,0.42))]" />
                            <div className="pl-5">
                              <div className="flex items-center gap-3">
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(143,160,138,0.14)] text-[12px] font-semibold text-[var(--color-sage-deep)]">
                                  {index + 1}
                                </span>
                                <p
                                  className="text-[18px] leading-8 text-[var(--color-ink)]"
                                  style={{ fontFamily: handwritingFont }}
                                >
                                  {item.title}
                                </p>
                              </div>
                              <div className="mt-4 space-y-4 text-[15.5px] leading-[2.02] text-[rgba(59,52,45,0.86)] md:text-[16px]">
                                {item.body.map((paragraph, paragraphIndex) => (
                                  <p key={`${item.title}-${paragraphIndex}`}>{paragraph}</p>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-[rgba(159,139,113,0.14)] pt-6">
                        <p>{content.closing}</p>
                        <div className="mt-8 text-right">
                          <p className="text-[11px] uppercase tracking-[0.28em] text-[rgba(120,97,74,0.62)]">
                            {locale === "zh" ? "署名" : "Signed"}
                          </p>
                          <p
                            className="mt-3 text-[clamp(1.8rem,2.8vw,2.55rem)] text-[rgb(122,89,55)]"
                            style={{ fontFamily: handwritingFont }}
                          >
                            {content.signature}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ) : null}
            </AnimatePresence>

            <motion.button
              type="button"
              layout
              transition={transition}
              onClick={() => setIsOpen((value) => !value)}
              aria-expanded={isOpen}
              aria-label={content.envelopeLabel}
              className="group relative z-30 mt-10 block w-full max-w-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(143,160,138,0.45)]"
            >
              <motion.div
                animate={isOpen && !prefersReducedMotion ? { y: -4, rotate: -1 } : { y: 0, rotate: 0 }}
                transition={transition}
                className="absolute left-1/2 top-4 z-40 h-14 w-20 -translate-x-1/2 rounded-b-[18px] rounded-t-[10px] border border-[rgba(170,149,122,0.18)] bg-[linear-gradient(180deg,rgba(255,247,236,0.96),rgba(245,233,217,0.9))] shadow-[0_8px_20px_rgba(92,77,62,0.08)]"
              >
                <div className="absolute left-1/2 top-3 h-8 w-8 -translate-x-1/2 rounded-full border border-[rgba(159,104,85,0.2)] bg-[radial-gradient(circle_at_35%_35%,rgba(183,124,104,0.92),rgba(133,82,68,0.98))] shadow-[inset_0_1px_3px_rgba(255,255,255,0.24)]" />
              </motion.div>

              <motion.div
                animate={
                  isOpen && !prefersReducedMotion
                    ? { rotateX: -176, y: -6, opacity: 0 }
                    : { rotateX: 0, y: 0, opacity: 1 }
                }
                transition={transition}
                style={{ transformStyle: "preserve-3d", transformOrigin: "top center", backfaceVisibility: "hidden" }}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[54%] rounded-t-[28px] bg-[linear-gradient(180deg,rgba(246,235,220,0.98),rgba(235,219,199,0.96))] shadow-[0_10px_25px_rgba(92,77,62,0.08)]"
              >
                <div
                  className="absolute inset-0 rounded-t-[28px]"
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                />
                <div
                  className="absolute inset-0 border border-[rgba(170,149,122,0.18)] bg-[linear-gradient(180deg,rgba(248,239,229,0.98),rgba(236,220,201,0.98))]"
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                />
              </motion.div>

              <div className="relative overflow-hidden rounded-[32px] border border-[rgba(170,149,122,0.2)] bg-[linear-gradient(180deg,rgba(248,239,229,0.98),rgba(237,224,206,0.98))] px-5 pb-7 pt-24 shadow-[0_20px_60px_rgba(92,77,62,0.1)] md:px-10 md:pb-9 md:pt-28">
                <div className="pointer-events-none absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] mix-blend-multiply" />
                <div
                  className="pointer-events-none absolute bottom-0 left-0 h-[53%] w-1/2 border-r border-t border-[rgba(170,149,122,0.16)] bg-[rgba(230,211,189,0.46)]"
                  style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
                />
                <div
                  className="pointer-events-none absolute bottom-0 right-0 h-[53%] w-1/2 border-l border-t border-[rgba(170,149,122,0.16)] bg-[rgba(230,211,189,0.46)]"
                  style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
                />

                <div className="relative z-10 mx-auto max-w-xl rounded-[24px] border border-[rgba(170,149,122,0.14)] bg-[rgba(255,249,242,0.82)] px-5 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                  <p className="text-[10px] uppercase tracking-[0.32em] text-[rgba(120,97,74,0.6)]">
                    {locale === "zh" ? "For A Future Meeting" : "For A Future Meeting"}
                  </p>
                  <p
                    className="mt-4 text-[clamp(1.95rem,3.8vw,3rem)] leading-tight text-[var(--color-ink)]"
                    style={{ fontFamily: handwritingFont }}
                  >
                    {content.envelopeLabel}
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-3 text-[rgba(120,97,74,0.58)]">
                    <span className="h-px w-10 bg-[rgba(170,149,122,0.24)]" />
                    <span
                      className="text-sm leading-none"
                      style={{ fontFamily: handwritingFont }}
                    >
                      {locale === "zh" ? "请亲启" : "Open me"}
                    </span>
                    <span className="h-px w-10 bg-[rgba(170,149,122,0.24)]" />
                  </div>
                  <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[rgba(143,160,138,0.14)] bg-[rgba(255,251,246,0.86)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(88,104,83,0.78)]">
                    <span className="h-px w-6 bg-[rgba(143,160,138,0.45)]" />
                    {isOpen ? (locale === "zh" ? "点击收起" : "Click to fold") : content.hint}
                    <span className="h-px w-6 bg-[rgba(143,160,138,0.45)]" />
                  </div>
                </div>
              </div>
            </motion.button>

          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
