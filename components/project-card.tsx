import { drawings } from "@/components/drawings";
import { Tags } from "@/components/tags";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const { name, problem, built, stack, data, team, status, award, repo, drawing, featured } =
    project;
  const meta = [team, status].filter(Boolean).join(", ").toLowerCase();
  const Drawing = drawing && drawings[drawing];

  return (
    <article
      className={`rounded-2xl border border-line p-6 ${
        featured
          ? "grid items-center gap-8 sm:col-span-2 sm:p-8 md:grid-cols-[1fr_minmax(0,20rem)]"
          : ""
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className={`font-semibold tracking-tight ${featured ? "text-2xl" : "text-xl"}`}>
            {name}
          </h3>
          {meta && <p className="font-mono text-[13px] text-dim">{meta}</p>}
        </div>
        {award && <p className="mt-2 text-[15px] text-accent">{award}</p>}
        <dl className="mb-6 mt-4 space-y-4">
          <Row label="problem">{problem}</Row>
          <Row label={team ? "what we built" : "what I built"}>{built}</Row>
        </dl>
        <div className="mt-auto">
          <p className="mb-2 font-mono text-[13px] text-dim">{stack ? "stack" : "data"}</p>
          <Tags items={stack ?? data ?? []} />
        </div>
        {repo && (
          <a
            href={repo}
            className="mt-3 inline-flex min-h-11 items-center self-start font-mono text-sm text-soft underline decoration-accent underline-offset-4 hover:text-ink"
          >
            {name} repository
          </a>
        )}
      </div>
      {Drawing && <Drawing />}
    </article>
  );
}

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <dt className="font-mono text-[13px] text-dim">{label}</dt>
      <dd className="mt-1 text-pretty text-soft">{children}</dd>
    </div>
  );
}
