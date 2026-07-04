import { experience } from "../data/resume";

export default function Experience() {
  return (
    <section id="experience" className="px-4 sm:px-8 py-16 sm:py-20 max-w-5xl mx-auto">
      <SectionHeading eyebrow="git log --stat" title="Experience" />

      <div className="mt-10 space-y-10">
        {experience.map((job) => (
          <article
            key={job.hash}
            className="rounded-lg border p-5 sm:p-6"
            style={{ borderColor: "var(--border)", background: "var(--surface)" }}
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs sm:text-sm">
              <span style={{ color: "var(--gold)" }}>commit {job.hash}</span>
              <span style={{ color: "var(--muted-dim)" }}>({job.branch})</span>
              <span className="ml-auto" style={{ color: "var(--muted)" }}>
                {job.date}
              </span>
            </div>

            <h3 className="mt-3 text-lg sm:text-xl font-semibold" style={{ color: "var(--text)" }}>
              {job.role}
            </h3>
            <p className="font-mono text-sm mt-1" style={{ color: "var(--teal)" }}>
              {job.company} <span style={{ color: "var(--muted-dim)" }}>· {job.location}</span>
            </p>

            <ul className="mt-4 space-y-2">
              {job.points.map((point, i) => (
                <li key={i} className="flex gap-3 text-sm sm:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                  <span className="font-mono shrink-0" style={{ color: "var(--gold)" }}>
                    +
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title }) {
  return (
    <div>
      <p className="font-mono text-xs sm:text-sm mb-2" style={{ color: "var(--muted-dim)" }}>
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "var(--text)" }}>
        {title}
      </h2>
      <div className="mt-3 h-px w-16" style={{ background: "var(--gold)" }} />
    </div>
  );
}
