import { profile } from "../data/resume";

export default function Contact() {
  return (
    <section id="contact" className="px-4 sm:px-8 py-16 sm:py-24 max-w-5xl mx-auto">
      <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div
          className="flex items-center gap-2 px-4 py-2.5 border-b font-mono text-xs"
          style={{ borderColor: "var(--border-soft)", color: "var(--muted)" }}
        >
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f0678a" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f2b441" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#4fd1c5" }} />
          <span className="ml-2">zsh — contact.sh</span>
        </div>

        <div className="p-5 sm:p-8 font-mono text-sm sm:text-base leading-8">
          <p style={{ color: "var(--muted-dim)" }}>$ whoami</p>
          <p style={{ color: "var(--text)" }} className="mb-3">
            {profile.name} — {profile.role}
          </p>

          <p style={{ color: "var(--muted-dim)" }}>$ cat contact.json</p>
          <div className="mb-3 pl-4" style={{ color: "var(--muted)" }}>
            <div>
              email:{" "}
              <a href={`mailto:${profile.email}`} style={{ color: "var(--teal)" }} className="hover:underline">
                {profile.email}
              </a>
            </div>
            <div>
              phone: <span style={{ color: "var(--teal)" }}>{profile.phone}</span>
            </div>
            <div>
              location: <span style={{ color: "var(--teal)" }}>{profile.location}</span>
            </div>
          </div>

          <p style={{ color: "var(--muted-dim)" }}>$ open --links</p>
          <div className="flex flex-wrap gap-3 mt-2">
            {[
              { label: "linkedin", href: profile.links.linkedin },
              { label: "github", href: profile.links.github },
              { label: "leetcode", href: profile.links.leetcode },
              { label: "geeksforgeeks", href: profile.links.gfg },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded border transition-colors"
                style={{ borderColor: "var(--border-soft)", color: "var(--gold)" }}
              >
                {l.label} ↗
              </a>
            ))}
          </div>

          <p className="mt-6" style={{ color: "var(--muted-dim)" }}>
            $ <span className="caret" />
          </p>
        </div>
      </div>

      <p className="text-center font-mono text-xs mt-8" style={{ color: "var(--muted-dim)" }}>
        © {new Date().getFullYear()} {profile.name}. Built with React & Vite.
      </p>
    </section>
  );
}
