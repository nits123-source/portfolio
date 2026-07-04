import { skills } from "../data/resume";
import { SectionHeading } from "./Experience";

const GROUPS = [
  { key: "languages", label: "languages" },
  { key: "frontend", label: "dependencies" },
  { key: "genai", label: "genai" },
  { key: "backend", label: "devDependencies" },
  { key: "cloud", label: "infra" },
  { key: "tools", label: "tooling" },
];

export default function Skills() {
  return (
    <section id="skills" className="px-4 sm:px-8 py-16 sm:py-20 max-w-5xl mx-auto">
      <SectionHeading eyebrow="cat package.json" title="Skills" />

      <div className="mt-10 rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div className="font-mono text-sm p-5 sm:p-6 overflow-x-auto">
          <div style={{ color: "var(--muted)" }}>{"{"}</div>
          {GROUPS.map(({ key, label }, gi) => (
            <div key={key} className="pl-4 sm:pl-6 py-1.5">
              <span style={{ color: "var(--gold)" }}>"{label}"</span>
              <span style={{ color: "var(--muted)" }}>: {"["}</span>
              <div className="flex flex-wrap gap-x-1 pl-4 sm:pl-6">
                {skills[key].map((item, i) => (
                  <span key={item} style={{ color: "var(--teal)" }}>
                    "{item}"{i < skills[key].length - 1 ? <span style={{ color: "var(--muted)" }}>,</span> : ""}
                  </span>
                ))}
              </div>
              <span style={{ color: "var(--muted)" }}>
                {"]"}
                {gi < GROUPS.length - 1 ? "," : ""}
              </span>
            </div>
          ))}
          <div style={{ color: "var(--muted)" }}>{"}"}</div>
        </div>
      </div>
    </section>
  );
}
