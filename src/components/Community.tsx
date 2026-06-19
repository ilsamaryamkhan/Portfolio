import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Plus } from "lucide-react";
import FadeIn from "./FadeIn";
import { COMMUNITY } from "../data/content";

export default function Community() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.1"] });
  const barW = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="community"
      className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-28 max-w-6xl mx-auto"
    >
      <FadeIn y={40}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay mb-3">
          Beyond the code
        </p>
        <h2
          className="font-display font-black tracking-tight leading-none mb-4"
          style={{ fontSize: "clamp(2.3rem, 9vw, 8rem)" }}
        >
          Community
        </h2>
        <p className="text-ink-soft font-light max-w-2xl mb-12 sm:mb-16 text-sm sm:text-base">
          Three years of building the rooms where engineers meet — hackathons, national
          contests, speaker sessions, and the industry bridges that pull a campus into the
          wider tech community.
        </p>
      </FadeIn>

      {/* Editorial index — large names, expand-on-hover/scroll highlights */}
      <div ref={ref} className="relative">
        {/* progress bar at top of list */}
        <div className="h-px bg-ink/12 relative mb-2">
          <motion.div className="absolute inset-y-0 left-0 bg-clay" style={{ width: barW }} />
        </div>

        {COMMUNITY.map((c, i) => (
          <IndexRow key={i} item={c} index={i} />
        ))}
      </div>
    </section>
  );
}

function IndexRow({ item, index }: { item: (typeof COMMUNITY)[number]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
      className="border-b border-ink/12 group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full py-7 sm:py-9 flex items-start sm:items-center gap-4 sm:gap-8 text-left"
      >
        <span className="font-mono text-xs sm:text-sm text-clay pt-2 sm:pt-0 shrink-0">
          0{index + 1}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
            <h3
              className="font-display font-bold leading-tight transition-colors group-hover:text-clay"
              style={{ fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)" }}
            >
              {item.role}
            </h3>
            <span className="font-mono text-xs text-ink-soft shrink-0">{item.dates}</span>
          </div>
          <p className="text-ink-soft text-sm sm:text-base mt-1">{item.org}</p>
        </div>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 pt-2 sm:pt-0"
        >
          <Plus className="w-6 h-6 text-clay" />
        </motion.span>
      </button>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="overflow-hidden"
      >
        <div className="pb-8 pl-10 sm:pl-16 max-w-3xl space-y-3">
          {item.highlights.map((h, hi) => (
            <p
              key={hi}
              className="text-ink-soft font-light leading-relaxed text-sm sm:text-[0.95rem]
                pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em]
                before:w-1.5 before:h-1.5 before:rounded-full before:bg-clay"
            >
              {h}
            </p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
