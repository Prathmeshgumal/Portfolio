/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight, FileText } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-20 md:gap-24 relative">
      <section id="hero">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="flex flex-col gap-4 order-2 md:order-1 md:max-w-[720px]">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-4xl font-semibold tracking-tighter sm:text-5xl lg:text-6xl"
              yOffset={8}
              text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
            />
            <BlurFadeText
              className="text-muted-foreground text-lg md:text-xl leading-relaxed"
              delay={BLUR_FADE_DELAY}
              text={DATA.description}
            />
            <BlurFade delay={BLUR_FADE_DELAY * 2}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={DATA.resumeUrl}
                  download="Prathmesh_Gumal_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <FileText className="size-4" aria-hidden />
                  Download resume
                </a>
                <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
                  {DATA.availability}
                </span>
              </div>
            </BlurFade>
          </div>
          <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2 flex-none">
            <div data-byte-perch data-byte-say="that's my human 👋" className="w-fit">
              <Avatar className="size-28 md:size-44 lg:size-48 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 data-byte-perch data-byte-say="he ships fast ⚡" className="w-fit text-2xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:items-start">
              <div className="prose max-w-[700px] text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert md:text-[17px]">
                <Markdown>{DATA.summary}</Markdown>
              </div>
              <dl className="flex flex-col gap-4 rounded-xl border bg-card p-5 text-sm">
                {DATA.quickFacts.map((fact) => (
                  <div key={fact.label} className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">{fact.label}</dt>
                    <dd className="text-right font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 data-byte-perch data-byte-say="built a CRM for Toyota!" className="w-fit text-2xl font-bold">Work Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 data-byte-perch data-byte-say="CGPA 8.1 📚" className="w-fit text-2xl font-bold">Education</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 8 + index * 0.05}
              >
                <Link
                  href={education.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 justify-between group"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                    <span>
                      {education.start} - {education.end}
                    </span>
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 data-byte-perch data-byte-say="so many tools 🛠️" className="w-fit text-2xl font-bold">Skills</h2>
          </BlurFade>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DATA.skillGroups.map((group, index) => (
              <BlurFade
                key={group.title}
                delay={BLUR_FADE_DELAY * 10 + index * 0.05}
                className="h-full"
              >
                <div className="flex h-full flex-col gap-4 rounded-xl border bg-card p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 flex-none items-center justify-center rounded-lg border bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <group.icon className="size-[18px]" aria-hidden />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-semibold leading-tight">{group.title}</h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex h-8 w-fit items-center gap-2 rounded-lg border bg-background px-3"
                      >
                        <skill.icon
                          className="size-4 flex-none"
                          style={skill.color ? { color: skill.color } : undefined}
                          aria-hidden
                        />
                        <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>
      <section id="contact" className="mx-auto w-full max-w-3xl">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
