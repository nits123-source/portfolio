import { useEffect, useState } from "react";
import { profile } from "../data/resume";

const FULL_TEXT = `const engineer = {
  name: "${profile.name}",
  role: "${profile.role}",
  based: "${profile.location}",
  experience: "${profile.yearsExperience} years",
  focus: [${profile.focus.map((f) => `"${f}"`).join(", ")}],
};`;

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(FULL_TEXT);
      setDone(true);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setTyped(FULL_TEXT.slice(0, i));
      if (i >= FULL_TEXT.length) {
        clearInterval(id);
        setDone(true);
      }
    }, 12);
    return () => clearInterval(id);
  }, []);

  const highlight = (text) =>
    text.split("\n").map((line, idx) => {
      const parts = line.split(/("(?:[^"\\]|\\.)*")/g);
      return (
        <div key={idx}>
          {parts.map((part, j) =>
            part.startsWith('"') ? (
              <span key={j} style={{ color: "var(--teal)" }}>
                {part}
              </span>
            ) : (
              <span key={j}>{part}</span>
            )
          )}
        </div>
      );
    });

  return (
    <section id="hero" className="px-4 sm:px-8 py-16 sm:py-24 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-10 items-start">
        <div className="hidden md:flex flex-col items-end pt-2 select-none">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="gutter-line leading-8">
              {i + 1}
            </span>
          ))}
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-mono text-sm mb-2" style={{ color: "var(--muted-dim)" }}>
            // frontend engineer, based in {profile.location}
          </p>
          <pre className="font-mono text-sm sm:text-base leading-8 whitespace-pre-wrap break-words">
            {highlight(typed)}
            {!done && <span className="caret" />}
          </pre>

          <p
            className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed"
            style={{ color: "var(--muted)", fontFamily: "var(--font-sans)" }}
          >
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="px-4 py-2 rounded border transition-colors"
              style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
            >
              amit --contact
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded border transition-colors"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              git clone github.com/amit
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded border transition-colors"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              open linkedin ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
