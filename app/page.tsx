import Image from "next/image";
import { RetroShowcase } from "@/components/RetroShowcase";
import { projects } from "@/data/projects";

const skills = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "PHP",
  "Python",
  "Tailwind CSS",
  "Git & GitHub",
];

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-[#e7e6df]/85 bg-[#faf9f6]/90 backdrop-blur-xl">
        <nav className="mx-auto flex min-h-[68px] w-[min(100%-48px,1000px)] items-center justify-between gap-6 max-[560px]:w-[calc(100%-36px)] max-[560px]:flex-wrap max-[560px]:gap-2 max-[560px]:py-2" aria-label="Main navigation">
          <a className="font-[var(--font-mono)] text-[13px] font-semibold tracking-[-0.04em] text-[#3149a5] max-[560px]:text-[11px]" href="#home">cyrusdale.dev</a>
          <div className="flex items-center gap-7 text-xs text-[#71756e] max-[560px]:gap-[13px] max-[560px]:text-[10px]">
            <a className="transition-colors hover:text-[#e46b4f]" href="#about">My story</a>
            <a className="transition-colors hover:text-[#e46b4f]" href="#journal">Life notes</a>
            <a className="transition-colors hover:text-[#e46b4f]" href="#projects">Projects</a>
            <a className="rounded-full border border-[#d9d2c4] px-[13px] py-2 text-[#252541] transition-colors hover:border-[#3149a5] hover:bg-[#edf0ff] hover:text-[#3149a5] max-[560px]:px-[9px] max-[560px]:py-1.5" href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-[min(100%-48px,1000px)] max-[560px]:w-[calc(100%-36px)]">
        <section className="grid min-h-[410px] grid-cols-[minmax(0,1.2fr)_minmax(220px,0.8fr)] items-center gap-12 py-[75px] pb-[78px] max-[760px]:min-h-[360px] max-[760px]:grid-cols-[minmax(0,1fr)_minmax(190px,0.75fr)] max-[760px]:gap-7 max-[560px]:min-h-0 max-[560px]:grid-cols-1 max-[560px]:gap-[30px] max-[560px]:py-[58px] max-[560px]:pb-12" id="home" aria-labelledby="hero-title">
          <div className="max-w-[700px]">
            <p className="m-0 flex items-center gap-[9px] font-[var(--font-mono)] text-[10px] tracking-[0.08em] text-[#788078] uppercase"><span className="size-[7px] rounded-full bg-[#e46b4f] shadow-[0_0_0_3px_#f9e5dd]" /> Student & developer</p>
            <svg className="mt-[21px] block h-[15px] w-[30px] rounded-[2px] shadow-[0_1px_3px_rgb(32_35_31_/_18%)]" viewBox="0 0 60 30" role="img" aria-label="Flag of the Philippines">
              <rect width="60" height="15" fill="#0038A8" />
              <rect y="15" width="60" height="15" fill="#CE1126" />
              <path d="M0 0 26 15 0 30Z" fill="#fff" />
              <circle cx="8" cy="15" r="3" fill="#FCD116" />
              <circle cx="4" cy="6" r="1" fill="#FCD116" />
              <circle cx="4" cy="24" r="1" fill="#FCD116" />
              <circle cx="21" cy="15" r="1" fill="#FCD116" />
            </svg>
            <h1 className="mt-3 text-[clamp(43px,6.5vw,68px)] leading-[1.03] font-semibold tracking-[-0.075em] max-[560px]:text-[clamp(43px,12vw,60px)]" id="hero-title">Cyrus Dale<br />C. Bahinting<span className="text-[#e46b4f]">.</span></h1>
            <p className="mt-5 max-w-[400px] text-[15px] leading-[1.8] text-[#71756e] max-[560px]:text-[13px]">
              A student, aspiring web developer, and work in progress. This is a little home for the things I build and the moments that matter to me.
            </p>
            <div className="mt-[27px] flex flex-wrap items-center gap-5">
              <a className="inline-flex min-h-[42px] items-center justify-center rounded-[7px] bg-[#3149a5] px-[15px] text-xs font-semibold text-white transition-colors hover:bg-[#25377f] motion-reduce:transition-none" href="#journal">Read my life notes</a>
              <a className="text-xs font-medium text-[#50564f] transition-colors hover:text-[#e46b4f] motion-reduce:transition-none" href="https://github.com/Cy-bit-commits" target="_blank" rel="noreferrer">GitHub</a>
              <a className="text-xs font-medium text-[#50564f] transition-colors hover:text-[#e46b4f] motion-reduce:transition-none" href="https://www.linkedin.com/in/cyrus-bahinting-bb230b352/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          <div className="w-full max-w-[300px] justify-self-end overflow-hidden rounded-2xl border border-[#d9def3] bg-[#edf0ff] shadow-[12px_12px_0_#f8d7c9] max-[760px]:max-w-[260px] max-[560px]:mt-1 max-[560px]:w-[78%] max-[560px]:max-w-[280px] max-[560px]:justify-self-center">
            <Image
              src="/profile.jpeg"
              alt="Cyrus with classmates"
              width={1280}
              height={720}
              priority
              className="aspect-[4/5] h-full w-full object-cover object-[center_38%]"
            />
          </div>
        </section>

        <section className="grid grid-cols-[0.8fr_1.2fr] gap-[50px] border-t border-[#e7e6df] py-12 max-[560px]:grid-cols-1 max-[560px]:gap-4 max-[560px]:py-9" id="about">
          <div>
            <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#788078] uppercase">The short version</p>
            <h2 className="mt-2 text-[23px] font-semibold tracking-[-0.055em] max-[560px]:text-[21px]">My story</h2>
          </div>
          <div className="max-w-[570px]">
            <p className="mt-[3px] text-sm leading-[1.85] text-[#71756e]">
              I’m studying at the University of Northwestern Mindanao and learning web development one idea at a time. This site brings together my projects, what I’m learning, and a few personal moments along the way.
            </p>
          </div>
        </section>

        <section className="border-t border-[#e7e6df] py-12 max-[560px]:py-9" id="journal">
          <div className="flex items-end justify-between gap-6 max-[560px]:items-start max-[560px]:flex-col max-[560px]:gap-2">
            <div>
              <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#788078] uppercase">A few things that make me, me</p>
              <h2 className="mt-2 text-[23px] font-semibold tracking-[-0.055em] max-[560px]:text-[21px]">Life notes</h2>
            </div>
            <p className="max-w-[360px] text-xs leading-[1.75] text-[#71756e]">
              Not a perfect timeline—just small snapshots of where I am and what I care about.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 max-[760px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:gap-3">
            <article className="rounded-[9px] border border-[#e7e2d9] bg-white p-5">
              <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#3149a5] uppercase">Learning</p>
              <h3 className="mt-3 text-base font-semibold tracking-[-0.035em]">One idea at a time</h3>
              <p className="mt-2 text-xs leading-[1.8] text-[#71756e]">
                I’m growing as a web developer by studying, trying things out, and making projects of my own.
              </p>
            </article>

            <article className="rounded-[9px] border border-[#e7e2d9] bg-white p-5">
              <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#984d3a] uppercase">Making</p>
              <h3 className="mt-3 text-base font-semibold tracking-[-0.035em]">Learning by building</h3>
              <p className="mt-2 text-xs leading-[1.8] text-[#71756e]">
                From little browser experiments to larger app ideas, each project gives me something new to learn.
              </p>
            </article>

            <article className="rounded-[9px] border border-[#e7e2d9] bg-white p-5">
              <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#756019] uppercase">Perspective</p>
              <h3 className="mt-3 text-base font-semibold tracking-[-0.035em]">More than a screen</h3>
              <p className="mt-2 text-xs leading-[1.8] text-[#71756e]">
                The best parts of life are often the simple moments shared with the people around me.
              </p>
            </article>
          </div>

          <div className="mt-10 border-t border-[#e7e6df] pt-8">
            <div className="flex items-end justify-between gap-6 max-[560px]:items-start max-[560px]:flex-col max-[560px]:gap-2">
              <div>
                <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#788078] uppercase">Snapshots along the way</p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.045em]">Photo journal</h3>
              </div>
              <p className="max-w-[360px] text-xs leading-[1.75] text-[#71756e]">
                A few favorite moments with family and friends.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-4 max-[760px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:gap-3">
              <article className="overflow-hidden rounded-[9px] border border-[#e7e2d9] bg-white">
                <div className="aspect-[1.65] overflow-hidden bg-[#eeeee9]">
                  <Image
                    src="/family.jpeg"
                    alt="A family outing outdoors"
                    width={2000}
                    height={1333}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 560px) 100vw, (max-width: 760px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#756019] uppercase">Family</p>
                  <h4 className="mt-2 text-sm font-semibold">Out and about together</h4>
                </div>
              </article>

              <article className="overflow-hidden rounded-[9px] border border-[#e7e2d9] bg-white">
                <div className="aspect-[1.65] overflow-hidden bg-[#eeeee9]">
                  <Image
                    src="/family2.jpg"
                    alt="A family photo together"
                    width={768}
                    height={1024}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 560px) 100vw, (max-width: 760px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#756019] uppercase">Family</p>
                  <h4 className="mt-2 text-sm font-semibold">A moment together</h4>
                </div>
              </article>

              <article className="overflow-hidden rounded-[9px] border border-[#e7e2d9] bg-white">
                <div className="aspect-[1.65] overflow-hidden bg-[#eeeee9]">
                  <Image
                    src="/friends.jpg"
                    alt="Friends sharing a moment at school"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 560px) 100vw, (max-width: 760px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#3149a5] uppercase">Friends</p>
                  <h4 className="mt-2 text-sm font-semibold">Good company at school</h4>
                </div>
              </article>
            </div>

            <details className="group mt-6">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-lg border border-[#d9def3] bg-[#edf0ff] px-4 text-xs font-semibold text-[#3149a5] transition-colors hover:bg-[#e3e8ff] [&::-webkit-details-marker]:hidden">
                <span>Curious about me? See a few more photos</span>
                <span className="font-[var(--font-mono)] text-base transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <div className="mt-4 grid grid-cols-3 gap-4 max-[760px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:gap-3">
                <article className="overflow-hidden rounded-[9px] border border-[#e7e2d9] bg-white">
                  <div className="aspect-[1.4] overflow-hidden bg-[#eeeee9]">
                    <Image
                      src="/house.jpeg"
                      alt="A garden view from home"
                      width={1197}
                      height={900}
                      className="h-full w-full object-cover"
                      sizes="(max-width: 560px) 100vw, (max-width: 760px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#527b59] uppercase">Home</p>
                    <h4 className="mt-2 text-sm font-semibold">A green view at home</h4>
                  </div>
                </article>

                <article className="overflow-hidden rounded-[9px] border border-[#e7e2d9] bg-white">
                  <div className="aspect-[1.4] overflow-hidden bg-[#eeeee9]">
                    <Image
                      src="/me.jpg"
                      alt="Cyrus spending time with a young child"
                      width={960}
                      height={960}
                      className="h-full w-full object-cover"
                      sizes="(max-width: 560px) 100vw, (max-width: 760px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#756019] uppercase">A little moment</p>
                    <h4 className="mt-2 text-sm font-semibold">Time together outdoors</h4>
                  </div>
                </article>

                <article className="overflow-hidden rounded-[9px] border border-[#e7e2d9] bg-white">
                  <div className="aspect-[1.4] overflow-hidden bg-[#eeeee9]">
                    <Image
                      src="/me2.jpeg"
                      alt="Cyrus sitting beside a calm stretch of water"
                      width={960}
                      height={1280}
                      className="h-full w-full object-cover"
                      sizes="(max-width: 560px) 100vw, (max-width: 760px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-[var(--font-mono)] text-[9px] tracking-[0.08em] text-[#3149a5] uppercase">Outdoors</p>
                    <h4 className="mt-2 text-sm font-semibold">A quiet moment by the water</h4>
                  </div>
                </article>
              </div>
            </details>
          </div>
        </section>

        <section className="border-t border-[#e7e6df] py-12 max-[560px]:py-9" id="skills">
          <div>
            <h2 className="text-[23px] font-semibold tracking-[-0.055em] max-[560px]:text-[21px]">Skills</h2>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2 p-0">
            {skills.map((skill, index) => <li className={`list-none rounded-[5px] border px-[11px] py-2 text-[11px] ${index % 3 === 0 ? "border-[#d9def3] bg-[#edf0ff] text-[#3149a5]" : index % 3 === 1 ? "border-[#f2d5c9] bg-[#fff0e8] text-[#984d3a]" : "border-[#e8dfb9] bg-[#fff8d9] text-[#756019]"}`} key={skill}>{skill}</li>)}
          </ul>
        </section>

        <RetroShowcase projects={projects} />

        <section className="mt-0 flex items-center justify-between gap-7 rounded-[10px] bg-[#252541] px-[30px] py-7 text-white max-[560px]:items-start max-[560px]:flex-col max-[560px]:px-5 max-[560px]:py-[23px]" id="contact">
          <div>
            <h2 className="text-[25px] font-medium tracking-[-0.05em]">Contact</h2>
          </div>
          <a className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-[7px] bg-[#ffd166] px-[15px] text-xs font-semibold text-[#252541] transition-colors hover:bg-[#ffe09a] motion-reduce:transition-none" href="mailto:cyrus@example.com">
            cyrus@example.com
          </a>
        </section>
      </main>

      <footer className="mt-[50px] border-t border-[#e7e6df]">
        <div className="mx-auto flex min-h-[65px] w-[min(100%-48px,1000px)] items-center justify-between gap-5 font-[var(--font-mono)] text-[9px] text-[#83877f] max-[560px]:w-[calc(100%-36px)]">
          <span>© Cyrus Dale C. Bahinting</span>
          <a className="transition-colors hover:text-[#527b59]" href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}
