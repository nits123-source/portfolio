import { education, achievements } from "../data/resume";
import { SectionHeading } from "./Experience";

export default function Education() {
  return (
    <section id="education" className="px-4 sm:px-8 py-16 sm:py-20 max-w-5xl mx-auto">
      <SectionHeading eyebrow="cat education.md" title="Education & Achievements" />

      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        <article className="rounded-lg border p-5 sm:p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
          <p className="font-mono text-xs" style={{ color: "var(--gold)" }}>
            tag: b.tech
          </p>
          <h3 className="mt-2 text-lg font-semibold" style={{ color: "var(--text)" }}>
            {education.school}
          </h3>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            {education.degree}
          </p>
          <p className="font-mono text-xs mt-2" style={{ color: "var(--muted-dim)" }}>
            {education.location} · {education.date}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {education.coursework.map((c) => (
              <span
                key={c}
                className="font-mono text-xs px-2 py-1 rounded border"
                style={{ borderColor: "var(--border-soft)", color: "var(--muted)" }}
              >
                {c}
              </span>
            ))}
          </div>
        </article>

        <article className="rounded-lg border p-5 sm:p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
          <p className="font-mono text-xs" style={{ color: "var(--teal)" }}>
            // achievements
          </p>
          <ul className="mt-3 space-y-2">
            {achievements.map((a, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                <span className="font-mono" style={{ color: "var(--gold)" }}>
                  ★
                </span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
