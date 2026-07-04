import { useEffect, useState } from "react";

const TABS = [
  { id: "hero", label: "profile.js" },
  { id: "experience", label: "experience.log" },
  { id: "projects", label: "projects/" },
  { id: "skills", label: "package.json" },
  { id: "education", label: "education.md" },
  { id: "contact", label: "contact.sh" },
];

export default function TitleBar() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ background: "rgba(11,14,20,0.92)", borderColor: "var(--border)", backdropFilter: "blur(8px)" }}
    >
      <div className="flex items-center gap-3 px-4 py-2.5 border-b" style={{ borderColor: "var(--border-soft)" }}>
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f0678a" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f2b441" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#4fd1c5" }} />
        </div>
        <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
          amit-kumar — portfolio
        </span>
      </div>
      <nav className="flex overflow-x-auto no-scrollbar" aria-label="Section navigation">
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => goTo(tab.id)}
              className="font-mono text-xs sm:text-sm px-4 py-2.5 whitespace-nowrap border-r transition-colors"
              style={{
                borderColor: "var(--border-soft)",
                background: isActive ? "var(--surface)" : "transparent",
                color: isActive ? "var(--gold)" : "var(--muted)",
                borderTop: isActive ? "2px solid var(--gold)" : "2px solid transparent",
              }}
              aria-current={isActive ? "true" : undefined}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
