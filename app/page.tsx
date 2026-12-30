import { existsSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties, ReactNode } from "react";
import { LocalTime } from "@/components/local-time";
import { ProjectCard } from "@/components/project-card";
import { Tags } from "@/components/tags";
import { blog, posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { profiles, site, skills } from "@/data/site";

// The Resume button appears once public/resume.pdf exists.
const hasResume = existsSync(join(process.cwd(), "public/resume.pdf"));

const postDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const button =
  "inline-flex min-h-11 items-center rounded-xl border px-4 font-mono text-sm transition-colors";
const outline = `${button} border-line text-soft hover:border-dim hover:text-ink`;
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[56rem] px-5 pt-6 sm:px-8 sm:pt-16">
      <a
        href="#main"
        className="absolute left-4 top-4 z-20 -translate-y-24 rounded-lg bg-accent px-4 py-3 font-semibold text-ground focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 font-mono">
        <nav aria-label="Main" className="flex">
          {["projects", "blog", "skills", "contact"].map((label) => (
            <a
              key={label}
              href={`#${label}`}
              className="inline-flex min-h-11 items-center pr-6 text-soft transition-colors hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>
        <LocalTime />
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <section aria-label="Introduction" className="pt-12 sm:pt-14">
          <h1 className="rise text-[2.75rem] font-semibold leading-tight tracking-tight sm:text-5xl">
            {site.name}
          </h1>
          <ul className="rise mt-4 space-y-2.5 text-lg text-soft" style={step(1)}>
            <Fact icon="M12 21c4-4.5 7-8 7-11.5a7 7 0 0 0-14 0C5 13 8 16.5 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z">
              {site.location}
            </Fact>
            <Fact icon="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5ZM6.5 11.5V16c1.5 1.7 3.3 2.5 5.5 2.5s4-.8 5.5-2.5v-4.5">
              {site.study}. CGPA {site.cgpa}
            </Fact>
            <Fact icon="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5">
              {site.leetcodeSolved}{" "}
              <a
                href={site.leetcode}
                className="text-ink underline decoration-accent underline-offset-4 hover:text-accent"
              >
                LeetCode problems
              </a>{" "}
              solved
            </Fact>
          </ul>
          <p className="rise mt-7 text-lg text-pretty" style={step(2)}>
            {site.about}
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={step(3)}>
            <a
              href="#projects"
              className={`${button} border-accent bg-accent font-semibold text-ground hover:border-ink hover:bg-ink`}
            >
              projects
            </a>
            {hasResume && (
              <a href={site.resume} className={outline}>
                resume
              </a>
            )}
            <a href={site.github} className={outline}>
              github
            </a>
          </div>
        </section>

        <Section id="projects">
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </Section>

        <Section id="blog">
          <ul className="border-b border-line">
            {posts.map(({ title, date, href }) => (
              <li key={href} className="border-t border-line">
                <a
                  href={href}
                  className="group flex flex-col gap-x-8 gap-y-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <span className="text-pretty text-lg font-medium transition-colors group-hover:text-accent">
                    {title}
                  </span>
                  <time dateTime={date} className="shrink-0 font-mono text-[13px] text-dim">
                    {postDate.format(new Date(date))}
                  </time>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={blog}
            className="mt-3 inline-flex min-h-11 items-center font-mono text-sm text-soft underline decoration-accent underline-offset-4 hover:text-ink"
          >
            all posts on Medium
          </a>
        </Section>

        <Section id="skills">
          <dl className="space-y-6">
            {skills.map(({ group, items }) => (
              <div key={group} className="grid gap-2.5 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                <dt className="text-soft">{group}</dt>
                <dd>
                  <Tags items={items} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact">
          <a
            href={`mailto:${site.email}`}
            className="inline-block py-2.5 text-[clamp(1.375rem,6vw,2.25rem)] font-semibold leading-tight tracking-tight underline decoration-accent decoration-2 underline-offset-8 hover:text-accent"
          >
            {site.email}
          </a>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {profiles.map(({ label, handle, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="block rounded-2xl border border-line px-5 py-4 transition-colors hover:border-dim"
                >
                  <span className="block font-semibold">{label}</span>
                  <span className="mt-0.5 block truncate font-mono text-[13px] text-soft">
                    {handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="mt-20 border-t border-line py-8 font-mono text-sm text-dim">
        {site.name}
      </footer>
    </div>
  );
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-20">
      <h2
        id={`${id}-title`}
        className="mb-5 font-mono text-base font-normal uppercase tracking-[0.12em] text-soft"
      >
        {id}
      </h2>
      {children}
    </section>
  );
}

function Fact({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="mt-1 size-5 shrink-0 text-dim"
      >
        <path d={icon} />
      </svg>
      <span>{children}</span>
    </li>
  );
}
