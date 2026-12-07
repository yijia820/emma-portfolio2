import Link from "next/link";
import { ArrowRight, Brain, Database, Globe, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import { MentorLetterSection } from "@/components/home/MentorLetterSection";
import { MotionWrap } from "@/components/shared/MotionWrap";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteContent } from "@/content/siteContent";
import { isLocale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = siteContent[locale].home;

  return (
    <main>
      <section className="container-shell pb-16 pt-14 md:pb-24 md:pt-24 lg:pt-32 relative">
        <div className="pointer-events-none absolute -left-10 top-20 text-[var(--color-sage)] opacity-20 -rotate-12">
          <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M20 50 Q 50 10 80 50 T 20 50" />
            <path d="M30 40 L 40 30 M 70 40 L 60 30" />
          </svg>
        </div>
        <div className="pointer-events-none absolute right-10 top-10 text-[var(--color-accent-warm)] opacity-30">
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="50" cy="50" r="40" strokeDasharray="4 8" />
            <path d="M50 20 L 50 80 M 20 50 L 80 50" strokeDasharray="4 8" />
          </svg>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center xl:gap-20 relative z-10">
          <MotionWrap delay={0.1} className="max-w-2xl">
            <div className="space-y-6 md:space-y-8">
              <h1 className="relative w-fit text-5xl font-semibold tracking-tight text-[var(--color-ink)] md:text-6xl lg:text-[4.5rem]">
                <span className="block text-2xl font-normal tracking-normal text-[var(--color-sage-deep)] opacity-80 md:text-3xl mb-4 relative inline-block">
                  {content.hero.greeting}
                  <span className="absolute -top-3 -right-6 text-[var(--color-accent)] opacity-60 rotate-12">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 2 L15 8 L22 9 L17 14 L18 21 L12 17 L6 21 L7 14 L2 9 L9 8 Z" />
                    </svg>
                  </span>
                </span>
                <span className="serif-heading relative z-10">{content.hero.name}</span>
                {/* Hand-drawn underline */}
                <div className="absolute -bottom-3 left-0 right-0 h-3 text-[var(--color-accent)] opacity-60">
                  <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <path d="M2 10 Q 50 2 100 6 T 198 8" />
                  </svg>
                </div>
              </h1>

              <div className="max-w-3xl">
                {content.hero.tagline.split("\n").map((line, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'inline-block text-[clamp(1.25rem,2.4vw,1.8rem)] leading-tight text-[rgb(122,89,55)] [font-family:"Kaiti_SC","STKaiti","KaiTi","Songti_SC",serif]'
                        : 'mt-4 max-w-2xl text-[15px] leading-7 text-[rgba(58,52,46,0.68)] md:text-[17px] md:leading-8'
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#future-mentor-letter"
                  className="group inline-flex items-center gap-3 rounded-full border border-[rgba(143,160,138,0.18)] bg-[rgba(255,251,246,0.88)] px-4 py-2.5 text-sm text-[var(--color-ink)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(143,160,138,0.3)] hover:bg-[rgba(255,251,246,0.98)]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(227,204,166,0.22)] text-[var(--color-sage-deep)] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 7.5 12 14l9-6.5" />
                      <path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
                    </svg>
                  </span>
                  <span className="text-left leading-tight">
                    {locale === "zh" ? "致我未来mentor一封信" : "A Letter To My Future Mentor"}
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[var(--color-sage-deep)] transition-transform duration-300 group-hover:translate-y-0.5"
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                </a>
                <Link
                  href={`/${locale}/beyond-resume#across-cultures`}
                  className="inline-flex items-center gap-3 rounded-full border border-[rgba(143,160,138,0.18)] bg-[rgba(255,251,246,0.88)] px-4 py-2.5 text-sm text-[var(--color-ink)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[rgba(143,160,138,0.3)]"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-[rgba(227,204,166,0.22)] text-[var(--color-sage-deep)]"><Globe size={16} aria-hidden /></span>
                  {locale === "zh" ? "我的跨文化经历" : "Across Cultures"}
                </Link>
                <Link
                  href={`/${locale}/beyond-resume#growth-case`}
                  className="group inline-flex items-center gap-3 rounded-full border border-[rgba(143,160,138,0.18)] bg-[rgba(255,251,246,0.88)] px-4 py-2.5 text-sm text-[var(--color-ink)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[rgba(143,160,138,0.3)]"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-[rgba(227,204,166,0.22)] text-[var(--color-sage-deep)]"><Sparkles size={16} aria-hidden /></span>
                  {locale === "zh" ? "最近的一次增长实践" : "My latest growth experiment"}
                  <ArrowRight className="size-4 text-[var(--color-sage-deep)] transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href="/cv.pdf" className="button-primary group relative overflow-hidden" download>
                  <span className="relative z-10 flex items-center gap-2">
                    {content.hero.resumeLabel}
                    <svg className="w-4 h-4 transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </span>
                </a>
                <a href={`mailto:yjthebest0820@gmail.com`} className="button-secondary">
                  {content.hero.emailLabel}
                </a>
              </div>
            </div>
          </MotionWrap>

          <MotionWrap delay={0.2} className="relative mt-10 lg:mt-0">
            {/* Hand-drawn connection line */}
            <div className="absolute -left-16 top-1/2 hidden text-[var(--color-sage)] opacity-20 lg:block pointer-events-none">
              <svg width="100" height="40" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 6">
                <path d="M0 20 Q 50 -10 100 20" />
              </svg>
            </div>

            <div className="relative mx-auto aspect-[1280/2127] w-full max-w-[304px] lg:max-w-[328px] group">
              {/* Photo Polarold Frame */}
              <div className="absolute inset-0 rounded-[26px] bg-[rgba(255,251,246,0.98)] p-3 shadow-[0_18px_40px_rgba(78,68,57,0.12)] border border-[rgba(0,0,0,0.04)] rotate-[2.5deg] transition-transform duration-500 group-hover:rotate-[1deg] group-hover:scale-[1.02] z-10">
                {/* Tape piece */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-[rgba(255,255,255,0.72)] shadow-sm backdrop-blur-sm border border-[rgba(0,0,0,0.05)] rotate-2 z-20" />

                <div className="flex h-full flex-col">
                  <div className="relative min-h-0 flex-1 overflow-hidden rounded-[20px] border border-[rgba(143,160,138,0.16)] bg-[linear-gradient(145deg,rgba(242,235,217,0.8),rgba(227,204,166,0.4))]">
                    <img
                      src="/images/hero.jpg"
                      alt={locale === "zh" ? "孙艺嘉头像" : "Portrait of Yijia Sun"}
                      className="relative z-10 h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.1] mix-blend-overlay"></div>
                  </div>

                </div>
              </div>

              <div className="absolute -bottom-5 right-0 z-30 flex items-end gap-2">
                <div className="relative rounded-md border border-[rgba(143,160,138,0.2)] bg-[rgba(255,251,246,0.96)] px-3 py-2 shadow-sm backdrop-blur-md -rotate-3">
                  <div className="absolute -top-1 left-1/2 h-1.5 w-4 -translate-x-1/2 rounded-full bg-[rgba(227,204,166,0.8)] opacity-60" />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-sage-deep)]">
                    {content.hero.floatingCards[2].label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--color-ink)]">
                    {content.hero.floatingCards[2].value}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[var(--color-muted)] opacity-60 -rotate-3">
                  {new Date().getFullYear()} ©
                </span>
              </div>

              {/* Floating Labels - styled as sticky notes/stickers */}
              <div className="absolute -left-6 top-10 z-20 flex flex-col gap-4">
                {content.hero.floatingCards.slice(0, 2).map((card, i) => (
                  <MotionWrap
                    key={card.label}
                    delay={0.4 + i * 0.1}
                    className={`relative rounded-md border border-[rgba(143,160,138,0.2)] bg-[rgba(255,251,246,0.95)] px-4 py-2.5 shadow-sm backdrop-blur-md ${i === 0 ? '-rotate-6' : 'rotate-3 translate-x-4'}`}
                  >
                    {/* Small pin/tape detail */}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-[rgba(227,204,166,0.8)] rounded-full opacity-60" />
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-sage-deep)]">{card.label}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--color-ink)]">{card.value}</p>
                  </MotionWrap>
                ))}
              </div>
              
              {/* MBTI Card */}
              <MotionWrap
                delay={0.6}
                className="absolute -right-4 bottom-16 z-20 rounded-md border border-[rgba(143,160,138,0.2)] bg-[rgba(255,251,246,0.95)] px-4 py-2.5 shadow-sm backdrop-blur-md rotate-6"
              >
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-[rgba(227,204,166,0.8)] rounded-full opacity-60" />
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-sage-deep)]">MBTI</p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--color-ink)]">INTJ-A</p>
              </MotionWrap>
            </div>
          </MotionWrap>
        </div>
      </section>

      {/* Snapshot Section */}
      <section id="what-i-achieve" className="container-shell section-shell relative scroll-mt-24">
        <div className="absolute top-10 right-4 md:right-12 text-[var(--color-accent-warm)] opacity-40 pointer-events-none hidden md:block">
          <svg width="40" height="40" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-[gentleFloat_6s_infinite]">
            <path d="M50 10 L 50 90 M 10 50 L 90 50" />
            <path d="M22 22 L 78 78 M 22 78 L 78 22" />
          </svg>
        </div>
        <MotionWrap>
          <SectionHeading eyebrow={content.snapshot.eyebrow} title={content.snapshot.title} />
        </MotionWrap>

        <div className="absolute left-1/2 top-40 bottom-10 w-px bg-[rgba(143,160,138,0.2)] hidden md:block" style={{ backgroundImage: 'linear-gradient(to bottom, transparent 50%, rgba(143,160,138,0.2) 50%)', backgroundSize: '1px 12px' }} />
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:gap-x-12 md:gap-y-16">
          {content.snapshot.items.map((item, index) => (
            <MotionWrap
              key={item.label}
              delay={0.1 * index}
              className={`relative ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8 md:translate-y-12'}`}
            >
              {/* Connector dot for timeline */}
              <div className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--color-sage)] hidden md:block ${index % 2 === 0 ? '-right-[29px]' : '-left-[29px]'}`} />
              
              <div className={`card-soft group relative overflow-hidden rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-1 ${
                index === 0 ? 'bg-[rgba(255,251,246,0.8)] border-[rgba(227,204,166,0.3)] rotate-[-1deg]' : 
                index === 1 ? 'bg-[rgba(245,240,232,0.6)] rotate-[1deg]' :
                index === 2 ? 'bg-[rgba(255,251,246,0.8)] rotate-[1deg]' :
                'bg-[rgba(245,240,232,0.6)] border-[rgba(143,160,138,0.2)] rotate-[-1deg]'
              }`}>
                {/* Paper fold effect */}
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-white rotate-45 border-l border-b border-[rgba(0,0,0,0.05)] shadow-sm" />
                
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-sage-deep)] opacity-80 mb-2">
                  {item.label}
                </p>
                <p className="text-xl font-semibold text-[var(--color-ink)] md:text-2xl mt-1 tracking-tight">
                  {item.value}
                </p>
                <p className="mt-2 whitespace-pre-line text-sm leading-6 muted-text">{item.detail}</p>
                {item.distinction && <p className="mt-3 border-t border-[var(--color-border)] pt-3 font-medium">{item.distinction}</p>}
              </div>
            </MotionWrap>
          ))}
        </div>
      </section>

      <section className="container-shell section-shell relative">
        <div className="absolute top-32 left-0 text-[var(--color-sage)] opacity-20 pointer-events-none hidden lg:block">
          <svg width="120" height="120" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-[gentleFloat_7s_infinite_reverse]">
            <path d="M20 100 Q 50 20, 100 100 T 180 100" />
            <path d="M20 120 Q 50 40, 100 120 T 180 120" />
            <path d="M20 140 Q 50 60, 100 140 T 180 140" />
          </svg>
        </div>
        <MotionWrap delay={0.1}>
          <SectionHeading eyebrow={content.whatIBring.eyebrow} title={content.whatIBring.title} description={content.whatIBring.description} />
        </MotionWrap>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {content.whatIBring.cards.map((card, index) => (
            <MotionWrap
              key={card.title}
              delay={0.2 + index * 0.1}
              className={`relative ${index === 1 ? 'lg:translate-y-8' : index === 2 ? 'lg:translate-y-16' : ''}`}
            >
              {/* Decorative hand-drawn squiggle behind cards */}
              <div className={`absolute -z-10 opacity-20 text-[var(--color-sage)] pointer-events-none ${
                index === 0 ? '-top-6 -left-6' : index === 1 ? '-bottom-8 -right-4' : '-top-8 right-0'
              }`}>
                {index === 0 && (
                  <svg width="60" height="60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M10 50 Q 30 10 50 50 T 90 50" />
                  </svg>
                )}
                {index === 1 && (
                  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="50" cy="50" r="40" strokeDasharray="4 8" />
                  </svg>
                )}
                {index === 2 && (
                  <svg width="50" height="50" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M20 20 L 80 80 M 80 20 L 20 80" />
                  </svg>
                )}
              </div>

              <article className={`card-soft h-full relative overflow-hidden p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg ${
                index === 0 ? 'bg-[rgba(255,251,246,0.9)] rounded-[32px] rounded-br-[80px]' : 
                index === 1 ? 'bg-[rgba(245,240,232,0.7)] rounded-[32px] rounded-tl-[80px]' :
                'bg-[rgba(255,251,246,0.9)] rounded-[32px] rounded-tr-[80px]'
              }`}>
                {/* Number tag */}
                <div className="absolute top-8 right-8 text-4xl font-serif text-[var(--color-sage)] opacity-10">
                  0{index + 1}
                </div>
                
                <h3 className="serif-heading text-2xl font-semibold text-[var(--color-ink)] relative inline-block">
                  {card.title}
                  {/* Highlight marker */}
                  <div className="absolute -bottom-1 left-0 w-full h-2 bg-[var(--color-accent-warm)] opacity-30 -rotate-1" />
                </h3>
                <div className="mt-6 space-y-4">
                  {card.text.split("\n\n").map((para, i) => (
                    <p key={i} className="text-[15px] leading-relaxed muted-text">
                      {para}
                    </p>
                  ))}
                </div>
              </article>
            </MotionWrap>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="container-shell section-shell mt-16 md:mt-24">
        <MotionWrap delay={0.1}>
          <div className="mx-auto max-w-6xl rounded-[42px] border border-[rgba(143,160,138,0.12)] bg-[linear-gradient(180deg,rgba(255,252,247,0.78),rgba(245,239,231,0.52))] px-6 py-14 md:px-10 md:py-16">
            <div className="text-center">
              <SectionHeading eyebrow={content.skills.eyebrow} title={content.skills.title} description={content.skills.description} />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {content.skills.groups.map((group, index) => {
                const cardThemes = [
                  {
                    bg: "bg-[rgba(219,231,214,0.62)]",
                    iconColor: "text-[var(--color-sage-deep)]",
                    Icon: Globe,
                  },
                  {
                    bg: "bg-[rgba(232,219,202,0.62)]",
                    iconColor: "text-[rgb(154,113,71)]",
                    Icon: Sparkles,
                  },
                  {
                    bg: "bg-[rgba(239,231,209,0.7)]",
                    iconColor: "text-[rgb(166,136,79)]",
                    Icon: Database,
                  },
                  {
                    bg: "bg-[rgba(226,229,241,0.72)]",
                    iconColor: "text-[rgb(98,110,164)]",
                    Icon: Brain,
                  },
                ];
                const theme = cardThemes[index % cardThemes.length];

                return (
                  <MotionWrap key={group.title} delay={index * 0.05} hoverLift>
                    <article className={`h-full rounded-[24px] border-2 border-white/55 p-8 shadow-sm transition-all duration-300 hover:border-[rgba(58,52,46,0.08)] hover:shadow-xl ${theme.bg}`}>
                      <div className="mb-4">
                        <theme.Icon className={`mb-2 h-6 w-6 ${theme.iconColor}`} />
                      </div>
                      <h3 className="serif-heading border-b border-black/5 pb-3 text-xl font-bold text-[var(--color-ink)]">
                        {group.title}
                      </h3>
                      <ul className="mt-5 space-y-3">
                        {group.tools.map((tool) => (
                          <li key={tool} className="flex items-start gap-2 text-sm font-medium text-[rgba(58,52,46,0.78)]">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/25" />
                            <span>{tool}</span>
                          </li>
                        ))}
                      </ul>

                      {group.section === "across-cultures" && (
                        <div className="mt-6">
                          <Link
                            href={`/${locale}/beyond-resume#across-cultures`}
                            className="group relative inline-flex min-w-[210px] items-center gap-3 rounded-[14px] border border-[rgba(166,136,79,0.18)] bg-[linear-gradient(180deg,rgba(255,250,245,0.98),rgba(245,236,224,0.96))] px-4 py-3 pr-5 text-left text-[rgb(122,89,55)] shadow-[0_10px_24px_rgba(122,89,55,0.07)] transition-all duration-300 hover:-translate-y-0.5 hover:rotate-[-1deg] hover:border-[rgba(166,136,79,0.32)] hover:shadow-[0_14px_28px_rgba(122,89,55,0.1)]"
                          >
                            <span className="absolute -top-1.5 left-5 h-3 w-14 rounded-full bg-[rgba(227,204,166,0.34)] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]" />
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[rgba(227,204,166,0.22)] text-[rgb(166,136,79)] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 12h15" />
                                <path d="m13 6 6 6-6 6" />
                              </svg>
                            </span>
                            <span className="flex flex-col leading-tight">
                              <span className="text-[10px] uppercase tracking-[0.18em] text-[rgba(122,89,55,0.56)]">
                                {locale === "zh" ? "查看更多" : "See More"}
                              </span>
                              <span className="mt-1 text-sm font-medium text-[rgb(112,84,57)]">
                                {locale === "zh" ? "跨文化经历" : "Across Cultures"}
                              </span>
                            </span>
                          </Link>
                        </div>
                      )}

                      {group.section === "creative-things" && (
                        <div className="mt-6">
                          <Link
                            href={`/${locale}/beyond-resume#creative-things`}
                            className="group relative inline-flex min-w-[210px] items-center gap-3 rounded-[14px] border border-[rgba(122,89,55,0.18)] bg-[linear-gradient(180deg,rgba(255,248,241,0.98),rgba(244,232,216,0.96))] px-4 py-3 pr-5 text-left text-[rgb(112,84,57)] shadow-[0_10px_24px_rgba(122,89,55,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:rotate-[1deg] hover:border-[rgba(122,89,55,0.34)] hover:shadow-[0_15px_30px_rgba(122,89,55,0.1)]"
                          >
                            <span className="absolute -top-1.5 left-5 h-3 w-14 rounded-full bg-[rgba(219,231,214,0.34)] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]" />
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[rgba(227,204,166,0.3)] text-[rgb(122,89,55)] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 19h16" />
                                <path d="M4 5h16" />
                                <path d="M4 12h10" />
                                <path d="m14 9 4 3-4 3" />
                              </svg>
                            </span>
                            <span className="flex flex-col leading-tight">
                              <span className="text-[10px] uppercase tracking-[0.18em] text-[rgba(122,89,55,0.56)]">
                                {locale === "zh" ? "查看更多" : "See More"}
                              </span>
                              <span className="mt-1 text-sm font-medium text-[rgb(112,84,57)]">
                                {locale === "zh" ? "有创意的事" : "Creative Things"}
                              </span>
                            </span>
                          </Link>
                        </div>
                      )}
                    </article>
                  </MotionWrap>
                );
              })}
            </div>
          </div>
        </MotionWrap>
      </section>

      <section className="container-shell section-shell">
        <MotionWrap>
          <SectionHeading
            eyebrow={content.featuredOutputs.eyebrow}
            title={content.featuredOutputs.title}
            description={content.featuredOutputs.description}
          />
        </MotionWrap>
        <div className="mt-16 space-y-16 lg:space-y-24 relative">
          <div className="absolute left-[15px] md:left-8 top-10 bottom-10 w-px bg-[rgba(143,160,138,0.2)] -z-10" style={{ backgroundImage: 'linear-gradient(to bottom, transparent 50%, rgba(143,160,138,0.2) 50%)', backgroundSize: '1px 12px' }} />
          
          {content.featuredOutputs.items.map((item, index) => (
            <MotionWrap
              key={item.title}
              delay={0.1 + index * 0.1}
              className="relative flex flex-col gap-6 md:gap-12 pl-10 md:pl-16 lg:pl-20"
            >
              {/* Timeline dot */}
              <div className="absolute left-[11px] md:left-[28px] top-8 md:top-10 w-2.5 h-2.5 rounded-full bg-[var(--color-sage)] ring-4 ring-[rgba(255,251,246,1)] z-10" />

              <div className="w-full max-w-4xl">
                <article className="group relative card-soft bg-[rgba(255,255,255,0.6)] hover:bg-[rgba(255,255,255,0.8)] transition-colors duration-300 p-8 md:p-10 rounded-[32px]">
                  <h3 className="serif-heading text-2xl font-semibold text-[var(--color-ink)] lg:text-3xl mb-4 relative inline-block">
                    {item.title}
                    <div className="absolute -bottom-1 left-0 w-full h-3 bg-[var(--color-accent-warm)] opacity-20 -rotate-1 group-hover:rotate-1 transition-transform" />
                  </h3>
                  <p className="text-base font-medium text-[var(--color-sage-deep)] mb-6 tracking-wide">{item.meta}</p>
                  
                  <div className="space-y-5 text-[15px] leading-relaxed muted-text">
                    <p>{item.context}</p>
                    <p>{item.whatIDid}</p>
                    {item.highlight && <div className="rounded-xl border border-[rgba(143,160,138,0.12)] bg-[rgba(245,240,232,0.6)] p-5 relative mt-6">
                      <div className="absolute top-0 left-0 w-1 h-full bg-[var(--color-sage)] opacity-30 rounded-l-xl" />
                      <p className="font-semibold text-[var(--color-ink)] text-sm tracking-widest uppercase mb-2">{locale === "zh" ? "成果" : "Results"}</p>
                      <p className="mt-1 text-[var(--color-ink)] font-medium opacity-90">{item.highlight}</p>
                    </div>}
                    {item.resourceLink && (
                      <div>
                        <a
                          href={item.resourceLink.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-2 text-sm font-medium text-[var(--color-sage-deep)] transition-colors hover:text-[var(--color-ink)]"
                        >
                          {item.resourceLink.label}
                          <ArrowRight
                            className="size-4 transition-transform group-hover/link:translate-x-0.5"
                            aria-hidden
                          />
                        </a>
                      </div>
                    )}
                    {item.caseLink && (
                      <div>
                        <Link
                          href={`/${locale}${item.caseLink.href}`}
                          className="group/link inline-flex items-center gap-2 text-sm font-medium text-[var(--color-sage-deep)] transition-colors hover:text-[var(--color-ink)]"
                        >
                          {item.caseLink.label}
                          <ArrowRight
                            className="size-4 transition-transform group-hover/link:translate-x-0.5"
                            aria-hidden
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            </MotionWrap>
          ))}
        </div>
      </section>

      <MotionWrap>
        <MentorLetterSection content={content.futureMentor} locale={locale} />
      </MotionWrap>

      <section className="container-shell -mt-1 pb-20 pt-3 md:pb-24 md:pt-5">
        <MotionWrap>
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#what-i-achieve"
              className="group inline-flex min-w-[190px] items-center justify-center gap-2 rounded-full border border-[rgba(143,160,138,0.18)] bg-[rgba(255,251,246,0.92)] px-5 py-3 text-sm text-[var(--color-ink)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(143,160,138,0.32)] hover:bg-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sage-deep)] opacity-70" />
              浏览首页内容
            </a>
            <Link
              href={`/${locale}/beyond-resume`}
              className="group inline-flex min-w-[190px] items-center justify-center gap-2 rounded-full border border-[rgba(170,149,122,0.2)] bg-[linear-gradient(180deg,rgba(248,239,229,0.96),rgba(239,228,211,0.92))] px-5 py-3 text-sm text-[rgb(112,84,57)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(170,149,122,0.34)] hover:shadow-[0_12px_28px_rgba(99,80,63,0.08)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[rgba(122,89,55,0.78)]" />
              浏览简历之外
            </Link>
          </div>
        </MotionWrap>
      </section>

      <section className="container-shell section-shell pb-20 pt-2 md:pt-4 relative">
        <MotionWrap>
          <section className="relative overflow-hidden rounded-[40px] border border-[rgba(143,160,138,0.3)] bg-[var(--color-sage-deep)] px-6 py-16 text-center md:py-24">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute left-8 top-4 text-6xl font-serif text-white/30 md:text-8xl -rotate-12">Hello</div>
              <div className="absolute right-10 top-14 text-5xl font-sans text-white/28 md:text-7xl rotate-6">Bonjour</div>
              <div className="absolute bottom-12 left-14 text-7xl font-serif text-white/18 md:text-[7rem] -rotate-6">Hola</div>
              <div className="absolute bottom-14 right-8 text-5xl font-sans text-white/28 md:text-7xl rotate-12">こんにちは</div>
              <div className="absolute left-1/4 top-1/2 text-4xl font-serif text-white/30 md:text-6xl -rotate-12">Ciao</div>
              <div className="absolute right-1/4 top-1/3 text-6xl font-sans font-semibold text-white/30 md:text-8xl rotate-3">你好</div>
              <div className="absolute left-1/2 top-[62%] -translate-x-1/2 text-3xl font-serif text-white/18 md:text-5xl rotate-2">Salut</div>
            </div>

            <div className="relative z-10 mx-auto max-w-3xl rounded-[32px] border border-white/10 bg-white/6 p-8 shadow-xl backdrop-blur-sm md:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#dce5d8]">{content.contact.eyebrow}</p>
              <h2 className="serif-heading mt-4 text-4xl font-semibold text-white md:text-5xl">{content.contact.title}</h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-lg">{content.contact.description}</p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link href={`mailto:${content.contact.email}`} className="button-primary">
                  {content.contact.emailLabel}
                </Link>

                <div className="group relative">
                  <button className="button-secondary border-white/20 bg-white/10 text-white hover:bg-white/20">
                    {content.contact.wechatLabel}
                  </button>
                  <div className="absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-white px-4 py-2 text-sm text-[var(--color-sage-deep)] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    {content.contact.wechatId}
                    <div className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white" />
                  </div>
                </div>

                <div className="group relative">
                  <button className="button-secondary border-white/20 bg-white/10 text-white hover:bg-white/20">
                    {content.contact.phoneLabel}
                  </button>
                  <div className="absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-white px-4 py-2 text-sm text-[var(--color-sage-deep)] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    {content.contact.phoneId}
                    <div className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </MotionWrap>
      </section>
    </main>
  );
}
