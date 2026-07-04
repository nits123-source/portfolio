import { projects } from "../data/resume";
import { SectionHeading } from "./Experience";

export default function Projects() {
  return (
    <section id="projects" className="px-4 sm:px-8 py-16 sm:py-20 max-w-5xl mx-auto">
      <SectionHeading eyebrow="ls projects/" title="Projects" />

      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {projects.map((p) => (
          <article
            key={p.name}
            className="rounded-lg border p-5 flex flex-col"
            style={{ borderColor: "var(--border)", background: "var(--surface)" }}
          >
            <div className="flex items-center gap-2 font-mono text-sm">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: p.color }} />
              <span style={{ color: "var(--text)" }}>{p.name}</span>
              <span className="ml-auto text-xs" style={{ color: "var(--muted-dim)" }}>
                {p.date}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed flex-1" style={{ color: "var(--muted)" }}>
              {p.description}
            </p>

            <p className="mt-3 font-mono text-xs" style={{ color: p.color }}>
              {p.stat}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2 py-1 rounded border"
                  style={{ borderColor: "var(--border-soft)", color: "var(--muted)" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
