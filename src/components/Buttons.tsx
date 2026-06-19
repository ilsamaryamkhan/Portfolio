import { PROFILE } from "../data/content";

export function ContactButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={`mailto:${PROFILE.email}`}
      className={`inline-block rounded-full bg-ink text-cream font-medium uppercase tracking-widest
        px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base
        transition-all duration-300 hover:bg-clay hover:scale-[1.03] ${className}`}
    >
      Contact me
    </a>
  );
}

export function GhostButton({
  href = "#",
  children,
  className = "",
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className={`inline-block rounded-full border-2 border-ink text-ink font-medium uppercase tracking-widest
        px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm
        transition-colors duration-300 hover:bg-ink hover:text-cream ${className}`}
    >
      {children}
    </a>
  );
}
