import Image from "next/image";
import type { Project } from "@/data/projects";

export function RetroShowcase({ projects }: { projects: Project[] }) {
  return (
    <section className="border-t border-[#e7e6df] py-12 pb-[62px] max-[560px]:py-9" id="projects">
      <div className="flex items-end justify-between gap-6 max-[560px]:items-start max-[560px]:flex-col max-[560px]:gap-2">
        <div>
          <h2 className="text-[23px] font-semibold tracking-[-0.055em] max-[560px]:text-[21px]">Projects</h2>
        </div>
      </div>

      <div className="mt-[25px] grid grid-cols-3 gap-4 max-[760px]:grid-cols-2 max-[560px]:mt-[19px] max-[560px]:grid-cols-1 max-[560px]:gap-3">
        {projects.map((project) => (
          <article className="group overflow-hidden rounded-[9px] border border-[#e7e2d9] bg-white transition duration-200 hover:-translate-y-[3px] hover:border-[#e6a58f] hover:shadow-[0_10px_26px_rgb(49_73_165_/_10%)] motion-reduce:transition-none" key={project.id}>
            <div className="aspect-[1.65] overflow-hidden bg-[#eeeee9] max-[560px]:aspect-[1.8]">
              <Image
                src={project.image}
                alt={`${project.title} project preview`}
                width={720}
                height={480}
                className="block h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none"
                sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
            </div>
            <div className="p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold tracking-[-0.025em]">{project.title}</h3>
                <span className="font-[var(--font-mono)] text-[9px] text-[#858980]">{project.year}</span>
              </div>
              <p className="mt-2 min-h-10 text-[11px] leading-[1.65] text-[#71756e] max-[560px]:min-h-0">{project.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-[5px] p-0" aria-label={`${project.title} technologies`}>
                {project.stack.map((tech) => <li className="list-none rounded-[5px] bg-[#f3f1ec] px-[7px] py-[5px] font-[var(--font-mono)] text-[8px] text-[#50564f]" key={tech}>{tech}</li>)}
              </ul>
              <div className="mt-[15px] flex gap-[17px] border-t border-[#efeee9] pt-3">
                {project.liveUrl && <a className="text-[10px] font-semibold text-[#3149a5] transition-colors hover:text-[#e46b4f]" href={project.liveUrl} target="_blank" rel="noreferrer">Live site</a>}
                {project.repoUrl && <a className="text-[10px] font-semibold text-[#3149a5] transition-colors hover:text-[#e46b4f]" href={project.repoUrl} target="_blank" rel="noreferrer">Repository</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
