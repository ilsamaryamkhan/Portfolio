import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GhostButton } from "./Buttons";
import { PROJECTS, type Project } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="px-4 sm:px-8 md:px-10 py-16 sm:py-20">
      <h2
        className="display-grad font-display font-black uppercase leading-none tracking-tighter
          text-center mb-12 sm:mb-16"
        style={{ fontSize: "clamp(2.5rem, 11vw, 10rem)" }}
      >
        Projects
      </h2>

      <div>
        {PROJECTS.map((p, i) => (
          <Card key={p.num} project={p} index={i} total={PROJECTS.length} />
        ))}
      </div>
    </section>
  );
}

function Card({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={ref} className="h-[88vh] sm:h-[90vh] flex items-start justify-center sticky top-16 md:top-24">
      <motion.article
        style={{ scale, top: `${index * 24}px` }}
        className="relative w-full max-w-5xl rounded-[28px] sm:rounded-[40px] md:rounded-[48px]
          border-2 border-ink bg-cream-deep p-4 sm:p-6 md:p-8 origin-top"
      >
        {/* Top row */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4 sm:mb-6">
          <div className="flex items-baseline gap-4">
            <span
              className="font-display font-black text-ink leading-none"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
            >
              {project.num}
            </span>
            <div>
              <p className="font-mono text-[0.7rem] sm:text-xs uppercase tracking-widest text-clay">
                {project.category} · {project.dates}
              </p>
              <h3
                className="font-display font-bold leading-tight"
                style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)" }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          <GhostButton href={project.repo} className="shrink-0">
            View project
          </GhostButton>
        </div>

        {/* Blurb + stack */}
        <p className="text-ink-soft font-light leading-relaxed max-w-2xl mb-2 text-sm sm:text-base">
          {project.blurb}
        </p>
        <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
          {project.stack.map((s) => (
            <span
              key={s}
              className="font-mono text-[0.65rem] sm:text-xs text-ink-soft border border-ink/20 rounded-full px-2.5 py-0.5"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Image grid: left col (2 stacked) + right col (1 tall) */}
        <div className="grid grid-cols-[2fr_3fr] gap-2 sm:gap-3">
          <div className="flex flex-col gap-2 sm:gap-3">
            <Img src={project.images.col1a} h="clamp(90px, 14vw, 175px)" />
            <Img src={project.images.col1b} h="clamp(110px, 18vw, 235px)" />
          </div>
          <Img src={project.images.col2} h="clamp(208px, 32vw, 422px)" />
        </div>
      </motion.article>
    </div>
  );
}

function Img({ src, h }: { src: string; h: string }) {
  return (
    <div
      className="rounded-[20px] sm:rounded-[28px] md:rounded-[36px] overflow-hidden bg-ink/5"
      style={{ height: h }}
    >
      <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" draggable={false} />
    </div>
  );
}
