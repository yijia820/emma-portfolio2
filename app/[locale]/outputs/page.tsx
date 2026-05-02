import { notFound } from "next/navigation";
import { MotionWrap } from "@/components/shared/MotionWrap";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteContent } from "@/content/siteContent";
import { isLocale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function OutputsPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = siteContent[locale].outputs;

  return (
    <main className="container-shell pb-24 pt-14 md:pt-20">
      <div className="section-shell pt-10">
        <MotionWrap>
          <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />
        </MotionWrap>

        <div className="mt-10 grid gap-8">
          {content.projects.map((project, index) => (
            <MotionWrap key={project.title} delay={index * 0.08} hoverLift>
              <article className="card-soft h-full rounded-[36px] p-6 md:p-8">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[rgba(123,143,119,0.14)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sage-deep)]">
                    {locale === "zh" ? "实习 / 项目" : "Internship / Project"}
                  </span>
                  <span className="text-sm leading-6 text-[var(--color-muted)]">{project.role}</span>
                </div>
                <h2 className="serif-heading text-3xl font-semibold text-[var(--color-ink)]">{project.title}</h2>
                <div className="mt-5 h-px bg-[rgba(123,143,119,0.16)]" />

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-[rgba(123,143,119,0.12)] bg-[rgba(255,251,246,0.56)] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sage-deep)]">
                      {locale === "zh" ? "业务背景" : "Context"}
                    </p>
                    <p className="mt-3 text-sm leading-7 muted-text">{project.context}</p>
                  </div>

                  <div className="rounded-[24px] border border-[rgba(123,143,119,0.12)] bg-[rgba(255,251,246,0.56)] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sage-deep)]">
                      {locale === "zh" ? "角色" : "Role"}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[var(--color-ink)]">{project.role}</p>
                  </div>

                  <div className="rounded-[24px] border border-[rgba(123,143,119,0.12)] bg-[rgba(255,251,246,0.56)] p-5 md:col-span-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sage-deep)]">
                      {locale === "zh" ? "我做了什么" : "What I Did"}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[var(--color-ink)]">{project.actions}</p>
                  </div>

                  <div className="rounded-[24px] border border-[rgba(123,143,119,0.16)] bg-[linear-gradient(180deg,rgba(233,240,230,0.74),rgba(244,247,240,0.58))] p-5 md:col-span-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sage-deep)]">
                      {locale === "zh" ? "成果" : "Results"}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[var(--color-ink)]">{project.highlight}</p>
                  </div>

                  <div className="rounded-[24px] border border-dashed border-[rgba(123,143,119,0.24)] bg-[rgba(255,251,246,0.56)] p-5 md:col-span-2">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sage-deep)]">
                          {locale === "zh" ? "材料" : "Materials"}
                        </p>
                        <p className="mt-3 text-sm leading-7 muted-text">{project.material}</p>
                      </div>
                      <span className="rounded-full border border-[rgba(123,143,119,0.2)] bg-[rgba(255,251,246,0.82)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-sage-deep)]">
                        {locale === "zh" ? "待补充" : "Add Later"}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[rgba(255,251,246,0.78)] px-3 py-1 text-xs text-[var(--color-muted)]">
                        {locale === "zh" ? "封面图" : "Cover Image"}
                      </span>
                      <span className="rounded-full bg-[rgba(255,251,246,0.78)] px-3 py-1 text-xs text-[var(--color-muted)]">
                        {locale === "zh" ? "PDF / Case Deck" : "PDF / Case Deck"}
                      </span>
                      <span className="rounded-full bg-[rgba(255,251,246,0.78)] px-3 py-1 text-xs text-[var(--color-muted)]">
                        {locale === "zh" ? "更多细节" : "Notes"}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </MotionWrap>
          ))}
        </div>
      </div>
    </main>
  );
}
