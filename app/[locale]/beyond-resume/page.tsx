import { notFound } from "next/navigation";
import { GrowthCaseSection } from "@/components/beyond/GrowthCaseSection";
import { MotionWrap } from "@/components/shared/MotionWrap";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteContent } from "@/content/siteContent";
import { isLocale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

function emphasisePhrase(text: string, phrase: string, className: string) {
  if (!phrase || !text.includes(phrase)) {
    return text;
  }

  const [before, after] = text.split(phrase);

  return (
    <>
      {before}
      <strong className={className}>{phrase}</strong>
      {after}
    </>
  );
}

export default async function BeyondResumePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const siteData = siteContent[locale];
  const content = siteData.beyondResume;
  const contactContent = siteData.home.contact;

  const movieEmphasis =
    locale === "zh"
      ? "让合适的人发现产品，也让产品更容易被理解和使用"
      : "helping the right people discover a product, and making the product easier to understand and use";

  const labels =
    locale === "zh"
      ? {
          howIWork: "我如何工作",
          howILearn: "我如何学习",
          strengths: "优势 & 优点",
          weaknesses: "不足与改进",
          book: "书籍推荐",
          film: "电影推荐",
          placeholder: "待补充",
          readNotes: "查看我的读书笔记",
          viewCase: "点击查看具体案例",
        }
      : {
          howIWork: "How I Work",
          howILearn: "How I Learn",
          strengths: "Strengths",
          weaknesses: "Weaknesses",
          book: "Book Recommendation",
          film: "Film Recommendation",
          placeholder: "To be added",
          readNotes: "Read My Notes",
          viewCase: "View Case Study",
        };

  const tocItems =
    locale === "zh"
      ? [
          { id: "why-sociology", label: "为什么学数字社会科学来做增长和运营" },
          { id: "how-i-learn", label: "我如何学习" },
          { id: "team-roles", label: "我在团队中的角色" },
          { id: "strengths-weaknesses", label: "优点与不足" },
          { id: "creative-things", label: "运营&创意设计" },
          { id: "across-cultures", label: "跨文化交流" },
          { id: "hobbies", label: "我的爱好" },
          { id: "growth-case", label: "增长案例复盘" },
          { id: "favorites", label: "我最喜欢的一本书和一部电影" },
        ]
      : [
          { id: "why-sociology", label: "Why Digital Social Science, Growth & Operations" },
          { id: "how-i-learn", label: "How I Learn" },
          { id: "team-roles", label: "The Role I Play in a Team" },
          { id: "strengths-weaknesses", label: "Strengths & Weaknesses" },
          { id: "creative-things", label: "Creative Things" },
          { id: "across-cultures", label: "Across Cultures" },
          { id: "hobbies", label: "Hobbies" },
          { id: "growth-case", label: "Growth Case Review" },
          { id: "favorites", label: "A Book & A Movie I Love" },
        ];

  const creativeContent =
    locale === "zh"
      ? {
          title: "一些有创意的事",
          rednoteTitle: "小红书内容运营",
          rednoteText:
            "从 0 到 1 做内容，也做出过爆款。有小红书账号运营经验，曾作为校园大使集中运营小红书账号一个月，有爆款，有审美，有网感。可熟练使用 Canva、剪映以及 AI 工具为创意提效。",
          rednoteTags: ["#内容运营", "#审美与网感"],
          singlePost: "单篇笔记：",
          impressions: "曝光",
          views: "阅读",
          interactions: "互动",
          visualTitle: "视觉表达",
          visualTool: "Canva 与 AI 工具",
          visualText: "我会用画面、版式和视觉节奏，把原本复杂的信息表达得更清楚，也更容易被记住。",
          imagePlaceholder: "预留新的图片位置",
          interviewTitle: "访谈&视频剪辑",
          interviewMeta: "采访与剪辑",
        }
      : {
          title: "Operations & Creative Design",
          rednoteTitle: "Rednote Content Operations",
          rednoteText:
            "I have experience operating Rednote accounts and once managed a campus ambassador account intensively for a month. I have worked on viral notes, developed a strong sense of visual taste and platform instinct, and can use Canva, Jianying, and AI tools to make creative work more efficient.",
          rednoteTags: ["#Content Ops", "#Taste & Internet Sense"],
          singlePost: "Single Post:",
          impressions: "Impressions",
          views: "Views",
          interactions: "Interactions",
          visualTitle: "Visual Communication",
          visualTool: "Canva & AI Tools",
          visualText: "I use imagery, layout rhythm, and pacing to make complex information feel clearer and easier to remember.",
          imagePlaceholder: "Reserved for another visual",
          interviewTitle: "Interviews & Video Editing",
          interviewMeta: "Interview & Editing",
        };

  return (
    <main className="container-shell pb-24 pt-14 md:pt-20">
      <div className="section-shell pt-10">
        <MotionWrap>
          <section className="relative overflow-hidden rounded-[44px] border border-[rgba(143,160,138,0.14)] bg-[linear-gradient(180deg,rgba(255,252,248,0.96),rgba(247,241,232,0.86))] px-7 py-12 md:px-12 md:py-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(227,204,166,0.18),transparent_28%),radial-gradient(circle_at_85%_18%,rgba(143,160,138,0.16),transparent_22%),linear-gradient(135deg,rgba(255,255,255,0.18),transparent_55%)]" />
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(143,160,138,0.28),transparent)]" />
            {/* Background elements */}
            <div className="pointer-events-none absolute -left-6 top-6 text-[var(--color-sage)] opacity-20">
              <svg width="132" height="132" viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M16 92C40 38 92 22 143 48" />
                <path d="M18 114C48 64 90 57 143 78" />
              </svg>
            </div>
            <div className="pointer-events-none absolute right-3 top-4 text-[var(--color-accent-warm)] opacity-30 md:right-8">
              <svg width="92" height="92" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M50 10L58 38L86 50L58 62L50 90L42 62L14 50L42 38Z" />
                <path d="M50 24V76" />
                <path d="M24 50H76" />
              </svg>
            </div>

            <div className="relative z-10 max-w-5xl">
              <div className="flex items-center gap-4">
                <p className="section-kicker !mb-0">{content.eyebrow}</p>
                <span className="h-px w-14 bg-[linear-gradient(90deg,rgba(143,160,138,0.55),transparent)]" />
              </div>
              <h2 className="serif-heading mt-7 max-w-4xl text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                {content.title}
              </h2>

              <div className="mt-9 max-w-4xl">
                <div className="relative">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="h-px w-8 bg-[rgba(143,160,138,0.42)]" />
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[rgba(88,104,83,0.78)]">
                      {locale === "zh" ? "目录" : "Page Index"}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-start gap-3 md:gap-4">
                    {tocItems.map((item, index) => {
                      const rotations = [
                        "rotate-[-1deg]",
                        "rotate-[0.8deg]",
                        "rotate-[-0.6deg]",
                        "rotate-[1deg]",
                        "rotate-[-0.8deg]",
                        "rotate-[0.6deg]",
                        "rotate-[-1.1deg]",
                        "rotate-[0.7deg]",
                      ];
                      const surfaces = [
                        "bg-[rgba(255,250,244,0.9)]",
                        "bg-[rgba(247,242,233,0.9)]",
                        "bg-[rgba(244,248,241,0.9)]",
                        "bg-[rgba(252,246,239,0.9)]",
                      ];

                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`group inline-flex min-h-[54px] max-w-full items-center gap-3 rounded-[16px] border border-[rgba(170,149,122,0.14)] px-4 py-3 text-sm leading-6 text-[rgba(58,52,46,0.84)] shadow-[0_8px_20px_rgba(78,68,57,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:rotate-0 hover:border-[rgba(143,160,138,0.22)] hover:shadow-[0_12px_24px_rgba(78,68,57,0.08)] ${rotations[index % rotations.length]} ${surfaces[index % surfaces.length]}`}
                        >
                          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[rgba(219,231,214,0.46)] text-[10px] font-medium text-[var(--color-sage-deep)] shadow-[inset_0_1px_0_rgba(255,255,255,0.82)]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="max-w-[15rem]">
                            {item.label}
                          </span>
                          <span className="text-[rgba(122,89,55,0.42)] transition-transform duration-300 group-hover:translate-x-0.5">
                            ↗
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </MotionWrap>

        <div className="mt-12 space-y-8 md:mt-16 md:space-y-10">
          <MotionWrap delay={0.04}>
            {/* How I Work Section - Sociological Background */}
      <section id="why-sociology" className="relative mt-24 scroll-mt-24 md:mt-32 max-w-5xl">
        <div className="relative rounded-[40px] bg-[rgba(255,255,255,0.4)] border border-[rgba(143,160,138,0.12)] p-8 md:p-14 lg:p-20">
          <p className="number-mark text-5xl opacity-20 -top-8 left-10">01</p>
          <h2 className="serif-heading text-3xl font-semibold text-[var(--color-ink)] md:text-4xl lg:text-5xl leading-tight max-w-3xl">
            {content.howIWork.title}
          </h2>

          <div className="mt-8 md:mt-10">
            <p className="text-lg leading-8 md:text-xl md:leading-9 text-[var(--color-ink)] font-medium max-w-3xl">
              {content.howIWork.intro.split('**').map((part: string, i: number) => 
                i % 2 === 1 ? (
                  <span key={i} className="relative inline-block mx-1">
                    <span className="relative z-10 text-[var(--color-ink)]">{part}</span>
                    <span className="absolute bottom-1 left-0 w-full h-3 bg-[var(--color-accent-warm)] opacity-40 -rotate-1 rounded-sm" />
                  </span>
                ) : part
              )}
            </p>
          </div>

          <div className="mt-16 space-y-12 md:space-y-16 relative">
            {/* Hand-drawn connecting line */}
            <div className="absolute left-[20px] top-4 bottom-4 w-px bg-[rgba(143,160,138,0.2)] hidden md:block" style={{ backgroundImage: 'linear-gradient(to bottom, transparent 50%, rgba(143,160,138,0.3) 50%)', backgroundSize: '1px 16px' }} />

            {content.howIWork.points.map((point: any, idx: number) => (
              <div key={idx} className="relative md:pl-16 group">
                <div className="absolute left-[16px] top-2 w-2.5 h-2.5 rounded-full bg-[var(--color-sage-deep)] ring-4 ring-[rgba(255,255,255,0.8)] hidden md:block" />
                
                <h3 className="text-xl font-semibold text-[var(--color-ink)] mb-4 flex items-start gap-2">
                  <span className="text-[var(--color-sage)] md:hidden">•</span>
                  {point.title}
                </h3>
                
                <div className="space-y-5">
                  <p className="text-[15px] leading-relaxed muted-text max-w-3xl">
                    {point.text.split('**').map((part: string, i: number) => 
                      i % 2 === 1 ? <strong key={i} className="font-semibold text-[var(--color-ink)]">{part}</strong> : part
                    )}
                  </p>

                  {point.example && (
                    <div className="relative mt-6 rounded-[20px] bg-[rgba(245,240,232,0.5)] border border-[rgba(227,204,166,0.4)] p-6 md:p-8 max-w-3xl group-hover:bg-[rgba(245,240,232,0.8)] transition-colors duration-300">
                      {/* Paperclip detail */}
                      <div className="absolute -top-3 right-8 w-3 h-8 border-2 border-[rgba(143,160,138,0.4)] rounded-full bg-transparent transform -rotate-12 z-10" />
                      <div className="absolute -top-1 right-8 w-2 h-4 bg-white z-0" />

                      <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-sage-deep)] mb-3 flex items-center gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg>
                        {locale === "zh" ? "实践举例" : "Example in Practice"}
                      </p>
                      <p className="text-[14px] leading-relaxed text-[var(--color-ink)] opacity-90">
                        {point.example}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 md:mt-24 text-center max-w-2xl mx-auto">
            <div className="inline-block relative">
              <div className="absolute -inset-4 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 rounded-full" />
              <p className="text-lg md:text-xl font-medium text-[var(--color-sage-deep)] relative z-10 italic">
                "{content.howIWork.conclusion}"
              </p>
            </div>
          </div>
        </div>
      </section>
          </MotionWrap>

          <MotionWrap delay={0.1}>
            <div className="space-y-4">
              <p className="inline-flex items-center gap-3 rounded-full border border-[rgba(143,160,138,0.14)] bg-[rgba(255,251,246,0.78)] px-4 py-2 text-[13px] font-medium text-[rgba(88,104,83,0.88)] shadow-sm">
                <span className="h-px w-6 bg-[var(--color-sage)] opacity-60" />
                {content.howILearn.intro}
              </p>
              <section id="how-i-learn" className="relative scroll-mt-24 overflow-hidden rounded-[38px] border border-[rgba(143,160,138,0.18)] bg-[linear-gradient(180deg,rgba(255,253,249,0.88),rgba(245,240,232,0.82))] px-6 py-8 md:px-8 md:py-10">
              <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl shrink-0 md:w-1/3">
                  <p className="number-mark">02</p>
                  <h2 className="serif-heading mt-4 text-4xl font-semibold text-[var(--color-ink)] md:text-5xl">
                    {content.howILearn.title}
                  </h2>
                </div>
                
                <div className="flex-1 md:mt-16 space-y-12">
                  {/* Core Methods */}
                  <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {content.howILearn.methods.map((method: any, idx: number) => (
                      <div key={idx} className="space-y-3">
                        <h3 className="text-sm font-semibold text-[var(--color-sage-deep)]">{method.title}</h3>
                        <p className="text-sm leading-relaxed muted-text">{method.text}</p>
                      </div>
                    ))}
                  </div>

                  <div className="h-[1px] w-full bg-[linear-gradient(90deg,transparent,rgba(143,160,138,0.2),transparent)]" />

                  {/* Master a New Field */}
                  <div className="space-y-8">
                    <div>
                      <h3 className="serif-heading text-2xl font-semibold text-[var(--color-ink)]">{content.howILearn.masterNewField.title}</h3>
                      <p className="mt-2 text-sm text-[var(--color-sage-deep)]">{content.howILearn.masterNewField.subtitle}</p>
                    </div>

                    <div className="space-y-6 border-l border-[rgba(143,160,138,0.2)] ml-2 pl-6">
                      {content.howILearn.masterNewField.steps.map((step: any, idx: number) => (
                        <div key={idx} className="relative space-y-3">
                          <span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-[var(--color-accent)] ring-4 ring-[rgba(255,253,249,1)]"></span>
                          <div>
                            <span className="text-xs font-semibold tracking-wider text-[var(--color-sage-deep)] uppercase">{step.step}</span>
                            <h4 className="text-base font-medium text-[var(--color-ink)] mt-1">{step.title}</h4>
                          </div>
                          <p className="text-sm leading-relaxed muted-text">{step.text}</p>

                          {/* Books Placeholder */}
                          {step.hasBooks && step.books && (
                            <div className="mt-4 grid gap-3 rounded-[24px] border border-[rgba(143,160,138,0.1)] bg-white/40 p-4 sm:grid-cols-2">
                              {step.books.map((book: { title: string; href: string }, bookIdx: number) => (
                                <a
                                  key={book.title}
                                  href={book.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="group rounded-[20px] border border-[rgba(170,149,122,0.12)] bg-[rgba(255,251,246,0.85)] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(143,160,138,0.22)] hover:shadow-[0_10px_20px_rgba(78,68,57,0.06)]"
                                >
                                  <div className="flex gap-3">
                                    <div className="relative h-24 w-[4.6rem] shrink-0 overflow-hidden rounded-[12px] border border-[rgba(170,149,122,0.14)] bg-[linear-gradient(180deg,rgba(250,246,240,0.95),rgba(238,231,221,0.88))] shadow-sm">
                                      <img
                                        src={bookIdx === 0 ? "/images/zhongcao.PNG" : "/images/yhzz.jpg"}
                                        alt={book.title}
                                        className="h-full w-full object-contain bg-[rgba(255,251,246,0.86)]"
                                      />
                                    </div>
                                    <div className="min-w-0 pt-1">
                                      <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-sage-deep)]">
                                        {bookIdx === 0 ? "Book 01" : "Book 02"}
                                      </p>
                                      <p className="mt-2 text-sm font-medium leading-6 text-[var(--color-ink)]">
                                        {book.title}
                                      </p>
                                      <span className="mt-3 inline-flex items-center gap-1 text-sm text-[rgb(122,89,55)] underline decoration-[rgba(122,89,55,0.22)] underline-offset-4">
                                        {labels.readNotes}
                                        <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                      </span>
                                    </div>
                                  </div>
                                </a>
                              ))}
                            </div>
                          )}

                          {/* Case Study Accordion */}
                          {step.hasCase && step.caseStudy && (
                            <details className="group mt-4 [&_summary::-webkit-details-marker]:hidden">
                              <summary className="flex cursor-pointer items-center justify-between gap-1.5 rounded-2xl bg-white/60 p-4 text-sm font-medium text-[var(--color-ink)] border border-[rgba(143,160,138,0.15)] transition-colors hover:bg-white/80">
                                <span className="flex items-center gap-2">
                                  <svg className="w-4 h-4 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                                  {labels.viewCase}: {step.caseStudy.title}
                                </span>
                                <span className="transition group-open:rotate-180">
                                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                </span>
                              </summary>
                              <div className="mt-2 rounded-2xl bg-white/40 p-5 border border-[rgba(143,160,138,0.1)] text-sm leading-relaxed space-y-4">
                                <div>
                                  <span className="font-semibold text-[var(--color-sage-deep)]">{locale === 'zh' ? '背景：' : 'Background: '}</span>
                                  <span className="muted-text">{step.caseStudy.background}</span>
                                </div>
                                <div>
                                  <span className="font-semibold text-[var(--color-sage-deep)] block mb-1">{locale === 'zh' ? '核心策略：' : 'Core Strategy: '}</span>
                                  <ul className="space-y-1.5 ml-1">
                                    {step.caseStudy.strategy.map((s: string, i: number) => (
                                      <li key={i} className="flex items-start gap-2 muted-text">
                                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]/60"></span>
                                        <span>{s}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <span className="font-semibold text-[var(--color-sage-deep)]">{locale === 'zh' ? '成果：' : 'Results: '}</span>
                                  <span className="muted-text">{step.caseStudy.results}</span>
                                </div>
                                <div className="pt-2 border-t border-[rgba(143,160,138,0.1)]">
                                  <span className="font-semibold text-[var(--color-sage-deep)] block mb-1">{locale === 'zh' ? '启示：' : 'Takeaways: '}</span>
                                  <ul className="space-y-1.5 ml-1">
                                    {step.caseStudy.takeaways.map((t: string, i: number) => (
                                      <li key={i} className="flex items-start gap-2 muted-text">
                                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]/60"></span>
                                        <span>{t}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </details>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              </section>
            </div>
          </MotionWrap>

          <MotionWrap delay={0.18} hoverLift>
            <section id="team-roles" className="relative scroll-mt-24 overflow-hidden rounded-[34px] border border-[rgba(143,160,138,0.14)] bg-[linear-gradient(180deg,rgba(255,252,248,0.97),rgba(244,238,229,0.9))] p-6 md:p-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(227,204,166,0.12),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(143,160,138,0.1),transparent_24%)]" />
              <div className="pointer-events-none absolute right-6 top-6 text-[rgba(143,160,138,0.22)]">
                <svg width="88" height="88" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M14 54C34 18 65 17 88 34" />
                  <path d="M12 74C36 48 62 46 86 54" />
                </svg>
              </div>

              <div className="relative z-10">
                <div className="max-w-2xl">
                  <p className="section-kicker">{locale === "zh" ? "In A Team" : "In A Team"}</p>
                  <h2 className="serif-heading mt-4 text-3xl font-semibold text-[var(--color-ink)] md:text-4xl">
                    {content.teamRoles.title}
                  </h2>
                </div>

                <div className="mt-10 grid gap-6 lg:grid-cols-3">
                  {content.teamRoles.roles.map((role, index) => {
                    const rotations = ["rotate-[-1.6deg]", "rotate-[1.2deg]", "rotate-[-0.8deg]"];
                    const accents = [
                      "bg-[rgba(255,251,246,0.94)]",
                      "bg-[rgba(246,240,232,0.96)]",
                      "bg-[rgba(251,247,241,0.94)]",
                    ];

                    return (
                      <article
                        key={role.role}
                        className={`relative rounded-[26px] border border-[rgba(143,160,138,0.14)] p-6 shadow-[0_14px_34px_rgba(78,68,57,0.07)] ${rotations[index]} ${accents[index]}`}
                      >
                        <div className="absolute -top-2 left-6 h-4 w-16 rounded-full bg-[rgba(227,204,166,0.3)] shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]" />
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[11px] uppercase tracking-[0.22em] text-[rgba(88,104,83,0.68)]">
                            0{index + 1}
                          </span>
                          <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(143,160,138,0.24),transparent)]" />
                        </div>
                        <h3 className="serif-heading mt-5 text-2xl font-semibold text-[var(--color-ink)]">
                          {role.role}
                        </h3>
                        <p className="mt-4 text-[15px] leading-8 text-[rgba(58,52,46,0.78)]">
                          {role.text}
                        </p>
                        <div className="mt-5 rounded-[18px] border border-[rgba(170,149,122,0.14)] bg-[rgba(255,255,255,0.46)] px-4 py-3 text-sm leading-7 text-[rgba(90,82,73,0.78)]">
                          <span className="font-medium text-[rgb(122,89,55)]">
                            {locale === "zh" ? "例子：" : "Example: "}
                          </span>
                          {role.example}
                        </div>
                      </article>
                    );
                  })}
                </div>

                <div className="mt-10">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-px w-10 bg-[rgba(170,149,122,0.38)]" />
                    <h3 className="text-sm font-medium tracking-[0.18em] text-[rgba(122,89,55,0.82)] uppercase">
                      {content.teamRoles.feedbackTitle}
                    </h3>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {content.teamRoles.feedback.map((item, index) => {
                      const noteRotations = ["rotate-[-2deg]", "rotate-[1.5deg]", "rotate-[-1deg]"];

                      return (
                        <div
                          key={item.label}
                          className={`relative rounded-[20px] border border-[rgba(170,149,122,0.14)] bg-[rgba(255,250,244,0.95)] px-5 py-5 shadow-[0_10px_26px_rgba(78,68,57,0.06)] ${noteRotations[index]}`}
                        >
                          <div className="absolute -top-1.5 left-5 h-3 w-12 rounded-full bg-[rgba(219,231,214,0.34)] shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]" />
                          <p className="text-[11px] uppercase tracking-[0.2em] text-[rgba(88,104,83,0.72)]">
                            {item.label}
                          </p>
                          <p className="mt-3 text-sm leading-7 text-[rgba(58,52,46,0.76)]">
                            {item.text}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </MotionWrap>

          <MotionWrap delay={0.16} hoverLift>
            <article id="strengths-weaknesses" className="card-soft h-full scroll-mt-24 rounded-[32px] p-6 md:p-8">
              <h2 className="serif-heading text-3xl font-semibold text-[var(--color-ink)] mb-6 flex items-center gap-3">
                {content.strengthsWeaknesses.title}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-warm)" strokeWidth="2" strokeLinecap="round" className="opacity-70">
                  <path d="M12 2 L15 8 L22 9 L17 14 L18 21 L12 17 L6 21 L7 14 L2 9 L9 8 Z" />
                </svg>
              </h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-sage-deep)] mb-4">
                    {locale === "zh" ? "优点" : "Strengths"}
                  </h3>
                  <p className="text-base font-medium text-[var(--color-ink)] mb-5 bg-[rgba(227,204,166,0.15)] inline-block px-3 py-1 rounded-md">
                    {content.strengthsWeaknesses.strengths.intro}
                  </p>
                  <div className="space-y-5">
                    {content.strengthsWeaknesses.strengths.items.map((item, i) => (
                      <div key={i} className="pl-4 border-l-2 border-[var(--color-border)]">
                        <h4 className="text-[var(--color-ink)] font-medium mb-2">{item.title}</h4>
                        <p className="text-sm leading-relaxed muted-text">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[var(--color-border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-sage-deep)] mb-4">
                    {locale === "zh" ? "不足" : "Weaknesses"}
                  </h3>
                  <div className="space-y-5">
                    {content.strengthsWeaknesses.weaknesses.items.map((item, i) => (
                      <div key={i} className="pl-4 border-l-2 border-[var(--color-border)]">
                        <h4 className="text-[var(--color-ink)] font-medium mb-2">{item.title}</h4>
                        <p className="text-sm leading-relaxed muted-text">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </MotionWrap>
        </div>

        <div className="mt-14 md:mt-20">
          <MotionWrap delay={0.28}>
            <section className="relative z-10 mx-auto max-w-7xl py-4">
              <section id="creative-things" className="scroll-mt-24 py-10 md:py-16">
                <div className="mb-16 text-center">
                  <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(143,160,138,0.14)] bg-[rgba(255,251,246,0.86)] px-4 py-2 text-[12px] font-medium tracking-[0.18em] text-[rgba(88,104,83,0.82)] shadow-sm">
                    <span className="h-px w-6 bg-[rgba(143,160,138,0.45)]" />
                    <span className="uppercase">Creative Lab</span>
                    <span className="h-px w-6 bg-[rgba(143,160,138,0.45)]" />
                  </div>
                  <div className="relative mx-auto mt-6 max-w-3xl">
                    <h2 className="serif-heading text-4xl font-semibold text-[var(--color-ink)] md:text-5xl">
                      {creativeContent.title}
                    </h2>
                    <div className="mx-auto mt-3 h-3 w-40 text-[rgba(227,204,166,0.72)]">
                      <svg viewBox="0 0 160 14" preserveAspectRatio="none" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                        <path d="M4 10C34 4 63 5 82 7C105 9 129 10 156 6" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                  <div className="relative z-10 flex flex-col lg:col-span-6">
                    <div className="flex h-full flex-col overflow-hidden rounded-[30px] border border-[rgba(143,160,138,0.14)] bg-[linear-gradient(180deg,rgba(255,252,248,0.88),rgba(246,239,229,0.78))] p-0 shadow-[0_18px_50px_rgba(78,68,57,0.08)] backdrop-blur-md transition-all duration-300 hover:bg-[linear-gradient(180deg,rgba(255,252,248,0.96),rgba(246,239,229,0.9))] hover:shadow-[0_24px_60px_rgba(78,68,57,0.12)]">
                      <div className="grid grid-cols-2 gap-4 border-b border-[rgba(143,160,138,0.12)] bg-[rgba(248,243,235,0.76)] p-6 md:p-8">
                        <div className="group relative aspect-[4/5] overflow-hidden rounded-[22px] border border-[rgba(143,160,138,0.16)] bg-[linear-gradient(180deg,rgba(255,251,246,0.95),rgba(241,233,220,0.88))] p-3 shadow-[0_14px_34px_rgba(88,74,60,0.08)]">
                          <div className="h-full w-full overflow-hidden rounded-[16px] border border-[rgba(143,160,138,0.2)] bg-[rgba(255,255,255,0.45)]">
                            <img src="/images/xhs1.jpg" alt="小红书内容图 1" className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                          </div>
                        </div>
                        <div className="group relative mt-8 aspect-[4/5] overflow-hidden rounded-[22px] border border-[rgba(170,149,122,0.16)] bg-[linear-gradient(180deg,rgba(255,251,246,0.94),rgba(238,227,210,0.88))] p-3 shadow-[0_14px_34px_rgba(88,74,60,0.07)]">
                          <div className="h-full w-full overflow-hidden rounded-[16px] border border-[rgba(170,149,122,0.2)] bg-[rgba(255,255,255,0.4)]">
                            <img src="/images/xhs2.jpg" alt="小红书内容图 2" className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-grow flex-col justify-center bg-[rgba(255,252,248,0.7)] p-8">
                        <div className="mb-6 text-center">
                          <h3 className="serif-heading mb-3 text-3xl font-bold text-[var(--color-ink)]">{creativeContent.rednoteTitle}</h3>
                          <p className="mb-4 text-lg font-light leading-relaxed text-[rgba(58,52,46,0.7)]">
                            {creativeContent.rednoteText}
                          </p>
                          <div className="flex flex-wrap justify-center gap-2 text-xs font-medium text-[rgba(58,52,46,0.6)]">
                            <span className="rounded-full bg-[rgba(219,231,214,0.72)] px-3 py-1.5 text-[var(--color-sage-deep)]">{creativeContent.rednoteTags[0]}</span>
                            <span className="rounded-full bg-[rgba(232,219,202,0.72)] px-3 py-1.5 text-[var(--color-ink)]">{creativeContent.rednoteTags[1]}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 divide-x divide-[rgba(143,160,138,0.1)] border-t border-[rgba(143,160,138,0.1)] pt-6 text-center">
                          <div>
                            <div className="mb-1 text-[10px] tracking-wider text-[rgba(90,82,73,0.42)]">{creativeContent.singlePost}</div>
                            <div className="mb-1 text-[10px] uppercase tracking-wider text-[rgba(90,82,73,0.42)]">{creativeContent.impressions}</div>
                            <div className="serif-heading text-xl font-bold text-[var(--color-sage-deep)]">72k+</div>
                          </div>
                          <div>
                            <div className="mb-1 text-[10px] uppercase tracking-wider text-[rgba(90,82,73,0.42)]">{creativeContent.views}</div>
                            <div className="serif-heading text-xl font-bold text-[var(--color-sage-deep)]">11k+</div>
                          </div>
                          <div>
                            <div className="mb-1 text-[10px] uppercase tracking-wider text-[rgba(90,82,73,0.42)]">{creativeContent.interactions}</div>
                            <div className="serif-heading text-xl font-bold text-[var(--color-sage-deep)]">2.6k+</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex flex-col gap-6 lg:col-span-6">
                    <div className="relative flex flex-grow flex-col justify-center overflow-hidden rounded-[30px] border border-[rgba(143,160,138,0.14)] bg-[linear-gradient(180deg,rgba(255,252,247,0.88),rgba(243,236,226,0.76))] p-8 shadow-[0_18px_50px_rgba(78,68,57,0.07)] backdrop-blur-md transition-all duration-300 hover:bg-[linear-gradient(180deg,rgba(255,252,247,0.96),rgba(243,236,226,0.86))] hover:shadow-[0_22px_58px_rgba(78,68,57,0.12)]">
                      <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(255,255,255,0.62)] blur-3xl" />
                      <div className="relative z-10 mb-10 mx-auto max-w-lg text-center">
                        <h3 className="serif-heading mb-2 text-2xl font-bold text-[rgb(122,101,75)]">{creativeContent.visualTitle}</h3>
                        <p className="mb-3 text-sm italic text-[rgba(58,52,46,0.55)]">{creativeContent.visualTool}</p>
                        <p className="mx-auto max-w-xs text-sm leading-relaxed text-[rgba(58,52,46,0.72)]">
                          {creativeContent.visualText}
                        </p>
                      </div>
                      <div className="relative z-10 flex items-center justify-center gap-6 pb-6">
                        <div className="relative w-[48%] aspect-[3/4] overflow-hidden rounded-lg border-[6px] border-white bg-white shadow-xl rotate-[-4deg] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
                          <img src="/images/haibao.jpg" alt="海报作品" className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                        </div>
                        <div className="relative mt-8 w-[48%] aspect-[3/4] overflow-hidden rounded-lg border-[6px] border-white bg-white shadow-xl rotate-[4deg] transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105">
                          <img src="/images/haibao2.png" alt={locale === "zh" ? "第二张海报作品" : "Second poster work"} className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                        </div>
                      </div>
                    </div>

                    <div className="w-full flex-shrink-0">
                      <a
                        href="https://www.bilibili.com/video/BV1oicuzkEyb?vd_source=bcae0edfeffb6ee34b898f8c5a7ed17c"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <div className="group relative overflow-hidden rounded-[30px] border border-[rgba(143,160,138,0.18)] bg-[var(--color-sage-deep)] p-0 shadow-[0_18px_52px_rgba(58,52,46,0.18)]">
                          <div className="relative aspect-[21/9] overflow-hidden">
                            <img src="https://yijia-portfolio-gamma.vercel.app/video-cover.jpg" alt="Video Cover" className="h-full w-full object-cover opacity-70 transition-opacity duration-500 group-hover:opacity-50" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-transform group-hover:scale-110">
                                <svg className="translate-x-0.5 fill-current text-white" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                              </div>
                            </div>
                          </div>

                          <div className="relative z-10 flex items-center justify-between bg-[rgba(98,116,94,0.95)] p-5 backdrop-blur-md">
                            <div>
                              <h3 className="serif-heading text-lg font-bold text-white">{creativeContent.interviewTitle}</h3>
                              <p className="mt-1 text-[10px] uppercase tracking-wider text-white/70">{creativeContent.interviewMeta}</p>
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50 transition-transform group-hover:translate-x-1">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              <section id="across-cultures" className="mt-14 scroll-mt-24">
                <MotionWrap delay={0.32}>
                  <section className="relative overflow-hidden rounded-[38px] border border-[rgba(143,160,138,0.14)] bg-[linear-gradient(180deg,rgba(255,252,248,0.97),rgba(244,238,229,0.88))] px-6 py-8 md:px-8 md:py-10">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(143,160,138,0.12),transparent_28%),radial-gradient(circle_at_88%_16%,rgba(227,204,166,0.15),transparent_24%)]" />
                    <div className="pointer-events-none absolute right-6 top-5 text-[rgba(143,160,138,0.24)]">
                      <svg width="78" height="78" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                        <path d="M16 54C34 20 68 15 88 34" />
                        <path d="M14 74C38 44 66 42 88 50" />
                        <path d="M22 88C42 68 61 66 79 70" />
                      </svg>
                    </div>

                    <div className="relative z-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
                      <div className="max-w-xl">
                        <p className="section-kicker">{content.acrossCultures.eyebrow}</p>
                        <h2 className="serif-heading mt-4 text-3xl font-semibold text-[var(--color-ink)] md:text-[2.6rem]">
                          {content.acrossCultures.title}
                        </h2>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {content.acrossCultures.places.map((place) => (
                            <span
                              key={place}
                              className="rounded-full border border-[rgba(143,160,138,0.16)] bg-[rgba(255,251,246,0.88)] px-3 py-1.5 text-[11px] tracking-[0.18em] text-[rgba(88,104,83,0.84)] shadow-sm"
                            >
                              {place}
                            </span>
                          ))}
                        </div>

                        <div className="mt-8 space-y-5">
                          {content.acrossCultures.intro.map((paragraph, index) => (
                            <p key={index} className="max-w-[36rem] text-[15px] leading-8 text-[rgba(58,52,46,0.78)] md:text-[16px]">
                              {paragraph}
                            </p>
                          ))}
                        </div>

                        <div className="mt-8 inline-flex max-w-[33rem] rounded-[22px] border border-[rgba(170,149,122,0.18)] bg-[rgba(248,240,231,0.82)] px-5 py-4 text-[15px] leading-7 text-[rgb(112,84,57)] shadow-[inset_0_1px_0_rgba(255,255,255,0.72)]">
                          <p className="serif-heading mb-2 text-2xl font-semibold">Think Locally, Grow Globally.</p>
                          <p>{content.acrossCultures.note}</p>
                        </div>
                      </div>

                      <div className="relative min-h-[720px] md:min-h-[760px]">
                        <div className="pointer-events-none absolute left-10 top-8 text-[rgba(143,160,138,0.2)]">
                          <svg width="92" height="92" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                            <path d="M12 58C31 25 63 19 88 34" />
                            <path d="M18 75C39 47 61 44 86 53" />
                          </svg>
                        </div>
                        <div className="pointer-events-none absolute right-12 top-36 text-[rgba(227,204,166,0.32)]">
                          <svg width="72" height="72" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                            <circle cx="50" cy="50" r="28" strokeDasharray="3 8" />
                          </svg>
                        </div>

                        <div className="absolute left-0 top-6 w-[48%] rotate-[-4deg]">
                          <div className="rounded-[26px] border border-[rgba(143,160,138,0.14)] bg-[rgba(255,251,246,0.96)] p-3 shadow-[0_16px_40px_rgba(78,68,57,0.08)]">
                            <div className="mb-2 flex justify-center">
                              <div className="h-5 w-16 rounded-[999px] bg-[rgba(227,204,166,0.28)] shadow-[inset_0_1px_0_rgba(255,255,255,0.68)]" />
                            </div>
                            <div className="aspect-[4/5] overflow-hidden rounded-[20px] border border-[rgba(143,160,138,0.18)] bg-[linear-gradient(180deg,rgba(250,246,240,0.96),rgba(239,233,224,0.86))] p-1.5">
                              <img src="/images/culture-1.jpg" alt="Across cultures photo 1" className="h-full w-full rounded-[16px] object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                            <p className="mt-3 text-center text-[11px] italic tracking-[0.08em] text-[rgba(90,82,73,0.52)]">quiet conversations</p>
                          </div>
                        </div>

                        <div className="absolute right-2 top-20 w-[44%] rotate-[5deg]">
                          <div className="rounded-[26px] border border-[rgba(170,149,122,0.14)] bg-[rgba(255,251,246,0.96)] p-3 shadow-[0_16px_40px_rgba(78,68,57,0.08)]">
                            <div className="mb-2 flex justify-center">
                              <div className="h-5 w-16 rounded-[999px] bg-[rgba(219,231,214,0.3)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]" />
                            </div>
                            <div className="aspect-[4/5] overflow-hidden rounded-[20px] border border-[rgba(170,149,122,0.18)] bg-[linear-gradient(180deg,rgba(252,247,241,0.96),rgba(238,229,214,0.86))] p-1.5">
                              <img src="/images/culture-2.jpg" alt="Across cultures photo 2" className="h-full w-full rounded-[16px] object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                            <p className="mt-3 text-center text-[11px] italic tracking-[0.08em] text-[rgba(90,82,73,0.52)]">shared contexts</p>
                          </div>
                        </div>

                        <div className="absolute left-6 bottom-32 w-[66%] rotate-[1.8deg] md:w-[68%]">
                          <div className="rounded-[28px] border border-[rgba(143,160,138,0.14)] bg-[rgba(255,251,246,0.97)] p-3 shadow-[0_18px_42px_rgba(78,68,57,0.08)]">
                            <div className="mb-2 flex justify-start pl-6">
                              <div className="h-4 w-20 rounded-[999px] bg-[rgba(227,204,166,0.22)] shadow-[inset_0_1px_0_rgba(255,255,255,0.72)]" />
                            </div>
                            <div className="aspect-[3/2] overflow-hidden rounded-[22px] border border-[rgba(143,160,138,0.18)] bg-[linear-gradient(180deg,rgba(249,245,239,0.96),rgba(237,230,219,0.86))] p-1.5">
                              <img src="/images/culture-3.jpg" alt="Across cultures photo 3" className="h-full w-full rounded-[18px] object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                            <p className="mt-3 pl-2 text-[11px] italic tracking-[0.08em] text-[rgba(90,82,73,0.5)]">friendship that stays</p>
                          </div>
                        </div>

                        <div className="absolute right-0 bottom-0 w-[58%] rotate-[-2.5deg] md:w-[60%]">
                          <div className="rounded-[28px] border border-[rgba(170,149,122,0.14)] bg-[rgba(255,251,246,0.97)] p-3 shadow-[0_18px_42px_rgba(78,68,57,0.08)]">
                            <div className="mb-2 flex justify-end pr-6">
                              <div className="h-4 w-20 rounded-[999px] bg-[rgba(219,231,214,0.24)] shadow-[inset_0_1px_0_rgba(255,255,255,0.72)]" />
                            </div>
                            <div className="aspect-[4/3] overflow-hidden rounded-[22px] border border-[rgba(170,149,122,0.18)] bg-[linear-gradient(180deg,rgba(251,247,241,0.96),rgba(238,230,217,0.86))] p-1.5">
                              <img src="/images/culture-4.jpg" alt="Across cultures photo 4" className="h-full w-full rounded-[18px] object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                            <p className="mt-3 pr-2 text-right text-[11px] italic tracking-[0.08em] text-[rgba(90,82,73,0.5)]">learning different rhythms</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </MotionWrap>
              </section>

              <section id="hobbies" className="mt-10 scroll-mt-24">
                <SectionHeading eyebrow="" title={content.hobbies.title} description="" />

                <div className="mt-8 space-y-8">
                  <MotionWrap delay={0.34} hoverLift>
                    <section className="relative overflow-hidden rounded-[34px] border border-[rgba(143,160,138,0.14)] bg-[linear-gradient(145deg,rgba(255,252,247,0.94),rgba(244,239,230,0.86))] p-6 md:p-8">
                      <div className="pointer-events-none absolute -right-6 top-4 text-[var(--color-accent-warm)] opacity-35">
                        <svg width="92" height="92" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M18 64C44 18 84 16 106 34" />
                          <path d="M12 84C38 46 82 46 108 58" />
                          <path d="M20 101C48 72 78 69 102 77" />
                        </svg>
                      </div>

                      <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
                        <div className="space-y-4">
                          <div>
                            <p className="number-mark">04</p>
                            <h2 className="serif-heading mt-4 text-3xl font-semibold text-[var(--color-ink)] md:text-4xl">
                              {content.hobbies.podcast.title}
                            </h2>
                          </div>

                          <div className="space-y-3">
                            {content.hobbies.podcast.description.split("\n\n").map((para, i) => (
                              <p key={i} className="text-sm leading-8 muted-text md:text-[15px]">
                                {para}
                              </p>
                            ))}
                          </div>
                        </div>

                        <div className="relative w-full aspect-square sm:aspect-auto sm:h-[400px]">
                          <div className="absolute top-0 right-10 text-[var(--color-sage)] opacity-28 -rotate-12 pointer-events-none">
                            <svg width="40" height="40" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <path d="M10 42C22 18 48 14 67 24" />
                              <path d="M12 58C27 34 48 33 69 40" />
                            </svg>
                          </div>
                          
                          <div className="absolute top-4 left-4 w-[54%] aspect-[3/4] bg-white p-2 sm:p-3 shadow-md border border-[rgba(0,0,0,0.04)] -rotate-3 transition-transform hover:rotate-0 hover:z-20 hover:scale-105 duration-300">
                            <div className="h-full w-full overflow-hidden border border-[rgba(143,160,138,0.16)] bg-[rgba(245,240,232,0.6)]">
                              <img src="/images/shouting.jpg" alt={locale === "zh" ? "播客收听时长" : "Podcast listening hours"} className="h-full w-full scale-[1.06] object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                          </div>

                          <div className="absolute top-[45%] right-8 w-[40%] aspect-square bg-white p-2 sm:p-3 shadow-lg border border-[rgba(0,0,0,0.04)] rotate-6 transition-transform hover:-rotate-2 hover:z-20 hover:scale-105 duration-300 group">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-3 bg-[rgba(255,255,255,0.8)] shadow-sm backdrop-blur-sm border border-[rgba(0,0,0,0.05)] rotate-2 z-10" />
                            <div className="h-full w-full overflow-hidden border border-[rgba(143,160,138,0.16)] bg-[rgba(245,240,232,0.6)]">
                              <img src="/images/shengdongzaokafei.jpg" alt="声动早咖啡" className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                          </div>

                          <div className="absolute top-[15%] right-2 w-[35%] aspect-square bg-white p-2 shadow-sm border border-[rgba(0,0,0,0.04)] rotate-12 transition-transform hover:rotate-0 hover:z-20 hover:scale-105 duration-300 group">
                            <div className="h-full w-full overflow-hidden border border-[rgba(143,160,138,0.16)] bg-[rgba(245,240,232,0.6)]">
                              <img src="/images/zixishi.jpg" alt="自习室" className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                          </div>

                          <div className="absolute bottom-4 left-10 w-[45%] aspect-square bg-white p-2 sm:p-3 shadow-xl border border-[rgba(0,0,0,0.04)] -rotate-6 transition-transform hover:rotate-2 hover:z-20 hover:scale-105 duration-300 group">
                            <div className="absolute -top-3 left-1/3 -translate-x-1/2 w-8 h-3 bg-[rgba(255,255,255,0.8)] shadow-sm backdrop-blur-sm border border-[rgba(0,0,0,0.05)] -rotate-3 z-10" />
                            <div className="h-full w-full overflow-hidden border border-[rgba(143,160,138,0.16)] bg-[rgba(245,240,232,0.6)]">
                              <img src="/images/xxfgs.jpg" alt="西西弗高速" className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                  </MotionWrap>

                  <MotionWrap delay={0.4} hoverLift>
                    <section className="relative overflow-hidden rounded-[34px] border border-[rgba(143,160,138,0.14)] bg-[linear-gradient(145deg,rgba(252,248,242,0.96),rgba(243,236,226,0.9))] p-6 md:p-8">
                      <div className="pointer-events-none absolute left-6 top-4 text-[var(--color-sage)] opacity-30">
                        <svg width="86" height="86" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M16 54C30 28 55 16 80 20" />
                          <path d="M18 74C42 48 72 40 100 44" />
                          <path d="M20 95C46 74 75 68 106 70" />
                        </svg>
                      </div>
                      <div className="pointer-events-none absolute right-10 top-10 text-[var(--color-accent-warm)] opacity-35">
                        <svg width="180" height="110" viewBox="0 0 180 110" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 86C28 74 40 55 55 48C71 40 80 58 98 52C117 45 122 25 141 26C152 26 160 33 168 42" strokeDasharray="6 8" />
                          <circle cx="14" cy="86" r="4" fill="currentColor" stroke="none" />
                          <circle cx="168" cy="42" r="4" fill="currentColor" stroke="none" />
                        </svg>
                      </div>

                      <div className="grid gap-8 md:grid-cols-[0.88fr_1.12fr] md:items-start">
                        <div className="relative w-full aspect-[4/3] sm:aspect-auto sm:h-[400px]">
                          <div className="absolute top-4 right-4 w-[65%] aspect-[3/4] bg-white p-2 sm:p-3 shadow-md border border-[rgba(0,0,0,0.04)] rotate-3 transition-transform hover:-rotate-1 hover:z-20 hover:scale-105 duration-300">
                            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[80%] h-px bg-[rgba(143,160,138,0.2)]" />
                            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[80%] h-px bg-[rgba(143,160,138,0.2)]" />
                            <div className="h-full w-full overflow-hidden bg-[rgba(245,240,232,0.6)] border border-[rgba(143,160,138,0.16)]">
                              <img src="/images/quanzhou.jpg" alt="泉州旅行照片" className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                            <div className="absolute bottom-4 left-4 -rotate-6">
                              <span className="inline-flex items-center gap-1 rounded-sm bg-[rgba(227,204,166,0.9)] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm font-mono tracking-wider">
                                QZ <span className="opacity-60 font-sans font-normal ml-0.5">泉州</span>
                              </span>
                            </div>
                          </div>

                          <div className="absolute bottom-4 left-4 w-[56%] aspect-[3/4] bg-white p-2 sm:p-3 shadow-lg border border-[rgba(0,0,0,0.04)] -rotate-6 transition-transform hover:rotate-2 hover:z-20 hover:scale-105 duration-300">
                            <div className="h-full w-full overflow-hidden bg-[rgba(245,240,232,0.6)] border border-[rgba(143,160,138,0.16)]">
                              <img src="/images/shantou.jpg" alt="汕头旅行照片" className="h-full w-full object-contain bg-[rgba(255,251,246,0.84)]" />
                            </div>
                            <div className="absolute -bottom-2 -right-2 rotate-12">
                              <span className="inline-flex items-center gap-1 rounded-sm bg-[var(--color-sage)] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm font-mono tracking-wider">
                                ST <span className="opacity-60 font-sans font-normal ml-0.5">汕头</span>
                              </span>
                            </div>
                          </div>

                          <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-4 -rotate-12 z-30">
                            <div className="relative rounded-md border border-[rgba(143,160,138,0.3)] bg-[rgba(255,251,246,0.95)] px-3 py-1.5 shadow-sm">
                              <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border border-[rgba(143,160,138,0.3)] shadow-inner" />
                              <span className="text-[10px] font-bold tracking-widest text-[var(--color-ink)] uppercase pl-2">
                                {locale === "zh" ? "下一站: 海外独旅" : "NEXT: SOLO ABROAD"}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-5 md:pt-8">
                          <div>
                            <p className="number-mark">05</p>
                            <h2 className="serif-heading mt-4 text-3xl font-semibold text-[var(--color-ink)] md:text-4xl">
                              {content.hobbies.soloTravel.title}
                            </h2>
                          </div>
                          <div className="space-y-3">
                            {content.hobbies.soloTravel.description.split("\n\n").map((para, i) => (
                              <p key={i} className="text-sm leading-8 muted-text md:text-[15px]">
                                {para}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>
                  </MotionWrap>
                </div>
              </section>
            </section>
          </MotionWrap>
        </div>

        {/* Growth Case Section */}
        <MotionWrap>
          <GrowthCaseSection content={content.growthCase} locale={locale} />
        </MotionWrap>

        {/* Favorites Section */}
        <div id="favorites" className="mt-10 scroll-mt-24">
          <MotionWrap delay={0.24}>
            <SectionHeading eyebrow="" title={content.favorites.title} description="" />
          </MotionWrap>
          
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {/* Book Card */}
            <MotionWrap delay={0.32} hoverLift>
              <article className="card-soft h-full rounded-[32px] p-6 md:p-8 flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[rgba(143,160,138,0.06)] rounded-bl-[100px] pointer-events-none transition-transform group-hover:scale-110 duration-500"></div>
                <div className="absolute -left-6 top-20 text-[var(--color-sage)] opacity-10 -rotate-12 pointer-events-none">
                  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M20 50 Q 50 10 80 50 T 20 50" />
                  </svg>
                </div>
                
                <div className="aspect-[3/4] w-full max-w-[160px] mx-auto mb-8 rounded-[4px] bg-white p-2 sm:p-3 shadow-md border border-[rgba(0,0,0,0.04)] -rotate-3 transition-transform group-hover:-rotate-1 group-hover:scale-105 duration-300">
                  <div className="h-full w-full overflow-hidden bg-[rgba(242,235,217,0.6)] border border-[rgba(143,160,138,0.18)] relative">
                    <img src="/images/yubucunzai.png" alt={content.favorites.book.title} className="h-full w-full object-contain bg-[rgba(255,251,246,0.82)]" />
                  </div>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-4 bg-[rgba(255,255,255,0.7)] shadow-sm backdrop-blur-sm border border-[rgba(0,0,0,0.05)] rotate-2 z-10" />
                </div>

                <div className="flex-1 relative z-10">
                  <h3 className="serif-heading text-2xl font-semibold text-[var(--color-ink)]">{content.favorites.book.title}</h3>
                  <p className="text-sm font-medium tracking-wide text-[var(--color-sage-deep)] mt-2 mb-5 inline-block border-b border-[var(--color-sage)]/30 pb-1">{content.favorites.book.author}</p>
                  <div className="space-y-4">
                    {content.favorites.book.description.split("\n\n").map((para, i) => (
                      <p key={i} className="text-sm leading-relaxed muted-text">{para}</p>
                    ))}
                  </div>
                </div>
              </article>
            </MotionWrap>

            {/* Movie Card */}
            <MotionWrap delay={0.4} hoverLift>
              <article className="card-soft h-full rounded-[32px] p-6 md:p-8 flex flex-col relative overflow-hidden group md:translate-y-8">
                <div className="absolute top-0 left-0 w-32 h-32 bg-[rgba(227,204,166,0.08)] rounded-br-[100px] pointer-events-none transition-transform group-hover:scale-110 duration-500"></div>
                
                <div className="aspect-[3/4] w-full max-w-[160px] mx-auto mb-8 rounded-[4px] bg-white p-2 sm:p-3 shadow-md border border-[rgba(0,0,0,0.04)] rotate-2 transition-transform group-hover:rotate-1 group-hover:scale-105 duration-300">
                  <div className="h-full w-full overflow-hidden bg-[rgba(242,235,217,0.6)] border border-[rgba(143,160,138,0.18)] relative">
                    <img src="/images/soul.png" alt={content.favorites.movie.title} className="h-full w-full object-contain bg-[rgba(255,251,246,0.82)]" />
                  </div>
                  <div className="absolute -top-2 -right-3 w-10 h-4 bg-[rgba(255,255,255,0.7)] shadow-sm backdrop-blur-sm border border-[rgba(0,0,0,0.05)] 45 z-10 rotate-45" />
                </div>

                <div className="flex-1 relative z-10">
                  <h3 className="serif-heading text-2xl font-semibold text-[var(--color-ink)]">{content.favorites.movie.title}</h3>
                  <p className="text-sm font-medium tracking-wide text-[var(--color-sage-deep)] mt-2 mb-5 inline-block border-b border-[var(--color-sage)]/30 pb-1">{content.favorites.movie.director}</p>
                  <div className="space-y-4">
                    {content.favorites.movie.description.split("\n\n").map((para, i) => (
                      <p key={i} className="text-sm leading-8 muted-text">
                        {emphasisePhrase(para, movieEmphasis, "font-semibold text-[var(--color-sage-deep)]")}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            </MotionWrap>
          </div>
        </div>

        {/* Contact Section */}
        <section id="contact-section" className="relative mt-24 scroll-mt-24 md:mt-32 max-w-5xl overflow-hidden rounded-[40px] bg-[var(--color-sage-deep)] px-6 py-16 text-center md:py-24 border border-[rgba(143,160,138,0.3)]">
          {/* Playful Multilingual Background */}
          <div className="pointer-events-none absolute inset-0 opacity-10 overflow-hidden flex items-center justify-center">
            <div className="absolute text-5xl md:text-7xl font-serif text-white/40 -rotate-12 -top-4 left-10">Hello</div>
            <div className="absolute text-4xl md:text-6xl font-sans text-white/30 rotate-6 top-12 right-20">Bonjour</div>
            <div className="absolute text-6xl md:text-8xl font-serif text-white/20 -rotate-6 bottom-10 left-20">Hola</div>
            <div className="absolute text-5xl md:text-6xl font-sans text-white/30 rotate-12 bottom-16 right-10">こんにちは</div>
            <div className="absolute text-4xl md:text-5xl font-serif text-white/40 -rotate-12 top-1/2 left-1/4">Ciao</div>
            <div className="absolute text-5xl md:text-7xl font-sans text-white/20 rotate-3 top-1/3 right-1/3">你好</div>
          </div>

          <div className="relative z-10 mx-auto max-w-xl backdrop-blur-sm bg-white/5 p-8 md:p-12 rounded-[32px] border border-white/10 shadow-xl">
            <h2 className="serif-heading mt-2 text-4xl font-semibold text-white md:text-5xl">
              请联系我
            </h2>
            <p className="mt-6 text-base leading-8 text-white/80">
                {contactContent.description}
              </p>
  
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`mailto:${contactContent.email}`}
                  className="button-primary"
                >
                  {contactContent.emailLabel}
                </a>
                
                <div className="group relative">
                  <button className="button-secondary bg-white/10 text-white border-white/20 hover:bg-white/20">
                    {contactContent.wechatLabel}
                  </button>
                  <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-[var(--color-sage-deep)] text-sm px-4 py-2 rounded-xl whitespace-nowrap shadow-lg">
                    {contactContent.wechatId}
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
                  </div>
                </div>
  
                <div className="group relative">
                  <button className="button-secondary bg-white/10 text-white border-white/20 hover:bg-white/20">
                    {contactContent.phoneLabel}
                  </button>
                  <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-[var(--color-sage-deep)] text-sm px-4 py-2 rounded-xl whitespace-nowrap shadow-lg">
                    {contactContent.phoneId}
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45" />
                  </div>
                </div>
              </div>
          </div>
        </section>
      </div>
    </main>
  );
}
