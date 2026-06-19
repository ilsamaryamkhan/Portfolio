import { Mail, ArrowUpRight } from "lucide-react";
import type { ComponentType } from "react";
import FadeIn from "./FadeIn";
import { PROFILE } from "../data/content";

const GithubGlyph: ComponentType<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
  </svg>
);

const LinkedinGlyph: ComponentType<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export default function Contact() {
  const links = [
    { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: GithubGlyph, label: "GitHub", value: "github.com/ilsamaryamkhan", href: PROFILE.github },
    { icon: LinkedinGlyph, label: "LinkedIn", value: "in/ilsa-maryam-khan", href: PROFILE.linkedin },
  ];

  return (
    <footer id="contact" className="px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 pb-12">
      <div className="max-w-5xl mx-auto">
        <FadeIn y={40}>
          <p className="font-mono text-xs uppercase tracking-widest text-clay mb-4">
            Let&apos;s build something
          </p>
          <h2
            className="display-grad font-display font-black uppercase leading-[0.85] tracking-tighter mb-12 sm:mb-16"
            style={{ fontSize: "clamp(2.8rem, 13vw, 12rem)" }}
          >
            Get in<br />touch
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {links.map((l, i) => (
            <FadeIn key={l.label} delay={i * 0.08} y={20}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border-2 border-ink
                  bg-cream-deep p-5 transition-colors duration-300 hover:bg-ink hover:text-cream"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <l.icon className="w-5 h-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono text-[0.65rem] uppercase tracking-widest opacity-60">
                      {l.label}
                    </p>
                    <p className="text-sm truncate">{l.value}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </FadeIn>
          ))}
        </div>

        <p className="font-mono text-xs text-ink-soft/60 mt-16 text-center">
          © {new Date().getFullYear()} Ilsa Maryam · Built with React & Framer Motion
        </p>
      </div>
    </footer>
  );
}
