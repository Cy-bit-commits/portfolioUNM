import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-neutral-200 p-6 transition hover:border-neutral-400">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex gap-4 text-sm font-medium">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
          >
            Live
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-neutral-600 underline underline-offset-4 hover:text-neutral-900"
          >
            Source
          </a>
        )}
      </div>
    </article>
  );
}