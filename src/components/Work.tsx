import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";
import { WORK } from "../data/content";

// Horizontal "split-flap" experience strip.
// Desktop: section is pinned; vertical scroll advances roles sideways on open cream — no cards.
// Mobile: clean vertical sequence of the same floating typography (no pin, no sideways scroll).

function useIsDesktop() {
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

export default function Work() {
  const isDesktop = useIsDesktop();
  return isDesktop ? <WorkDesktop /> : <WorkMobile />;
}

function WorkDesktop() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 20, mass: 0.4 });

  const n = WORK.length;
  // Stepped mapping with dwell plateaus. Role i parks at -i*100%.
  // We reserve a small tail (last 12% of scroll) so the FINAL role also gets a real hold.
  const usable = 0.88;
  const inputRange: number[] = [0];
  const outputRange: string[] = ["0%"];
  const slideFrac = 0.4; // portion of each segment used for the slide to the next role
  for (let i = 0; i < n - 1; i++) {
    const segEnd = ((i + 1) / n) * usable;
    const slideStart = segEnd - (slideFrac / n) * usable;
    inputRange.push(slideStart);
    outputRange.push(`-${i * 100}%`);
    inputRange.push(segEnd);
    outputRange.push(`-${(i + 1) * 100}%`);
  }
  // hold final role through the tail to the end
  inputRange.push(1);
  outputRange.push(`-${(n - 1) * 100}%`);
  const x = useTransform(smooth, inputRange, outputRange);

  return (
    <section id="work" ref={sectionRef} style={{ height: `${n * 100}vh` }} className="relative">
      {/* Pinned viewport */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-baseline px-6 md:px-12 pt-10 md:pt-14 z-20">
          <span className="font-mono text-xs tracking-[0.22em] text-clay uppercase">Experience</span>
          <span className="font-mono text-xs tracking-[0.15em] text-ink-soft">
            01 — 0{n} &nbsp;scroll ↓
          </span>
        </div>

        {/* Sliding track */}
        <motion.div style={{ x }} className="flex-1 flex items-stretch">
          {WORK.map((w, i) => (
            <Panel key={i} role={w} index={i} progress={smooth} total={n} />
          ))}
        </motion.div>

        {/* Progress bar */}
        <Progress progress={smooth} total={n} />
      </div>
    </section>
  );
}

// Mobile: simple vertical sequence, no pinning, no horizontal scroll.
function WorkMobile() {
  return (
    <section id="work" className="px-6 py-16">
      <div className="flex justify-between items-baseline mb-10">
        <span className="font-mono text-xs tracking-[0.22em] text-clay uppercase">Experience</span>
        <span className="font-mono text-xs tracking-[0.15em] text-ink-soft">01 — 0{WORK.length}</span>
      </div>
      <div className="space-y-16">
        {WORK.map((w, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative"
          >
            <span
              className="pointer-events-none select-none absolute -top-6 -left-1 font-display font-black leading-none"
              style={{ fontSize: "6.5rem", color: "transparent", WebkitTextStroke: "1.5px rgba(26,22,17,0.12)" }}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="relative z-10 pt-10">
              <p className="font-mono text-xs tracking-[0.12em] text-clay mb-2">
                {w.dates.toUpperCase()}
              </p>
              <h3
                className="font-display font-black text-ink leading-[0.97] tracking-tight"
                style={{ fontSize: "clamp(1.9rem, 8vw, 2.6rem)" }}
              >
                {w.role}
              </h3>
              <p className="font-sans italic text-ink-soft mt-2 text-base">
                {w.org} · {w.location}
              </p>
              <div className="border-l-2 border-clay pl-5 space-y-3 mt-5">
                {w.bullets.map((b, bi) => (
                  <p key={bi} className="text-ink-soft leading-relaxed text-sm">
                    {b}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Panel({
  role,
  index,
  progress,
  total,
}: {
  role: (typeof WORK)[number];
  index: number;
  progress: MotionValue<number>;
  total: number;
}) {
  // Each panel's segment within [0,1]
  const segStart = index / total;
  const segEnd = (index + 1) / total;
  // ghost numeral drifts slightly across its own segment
  const numX = useTransform(progress, [segStart, segEnd], [50, -50]);

  const num = String(index + 1).padStart(2, "0");
  const nextNum = String(index + 2).padStart(2, "0");

  return (
    <div className="relative w-screen shrink-0 h-full flex items-center px-6 md:px-12">
      {/* Giant ghost numeral bleeding off top-left */}
      <motion.span
        style={{ x: numX }}
        className="pointer-events-none select-none absolute -top-2 md:-top-6 left-2 md:left-6 font-display font-black leading-none"
        aria-hidden="true"
      >
        <span
          className="block"
          style={{
            fontSize: "clamp(9rem, 26vw, 22rem)",
            color: "transparent",
            WebkitTextStroke: "2px rgba(26,22,17,0.12)",
          }}
        >
          {num}
        </span>
      </motion.span>

      {/* Content: role typography (left) + bullets (right), floating on cream */}
      <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-12 items-center mt-10 md:mt-16">
        {/* Left: role */}
        <div>
          <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-clay mb-3 md:mb-4">
            {role.dates.toUpperCase()}
          </p>
          <h3
            className="font-display font-black text-ink leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(2.1rem, 5.2vw, 4.2rem)" }}
          >
            {role.role}
          </h3>
          <p className="font-sans italic text-ink-soft mt-3 md:mt-4 text-base md:text-lg">
            {role.org} · {role.location}
          </p>
        </div>

        {/* Right: bullets held by a thin clay rule, no box */}
        <div className="border-l-2 border-clay pl-5 md:pl-7 space-y-4 md:space-y-5">
          {role.bullets.map((b, bi) => (
            <p
              key={bi}
              className="text-ink-soft leading-relaxed text-sm md:text-[15px]"
            >
              {b}
            </p>
          ))}
        </div>
      </div>

      {/* Faint next numeral peeking at right edge */}
      {index < total - 1 && (
        <span
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 right-[-2rem] md:right-[-1rem] font-display font-black leading-none hidden md:block"
          style={{ fontSize: "clamp(6rem, 11vw, 11rem)", color: "rgba(26,22,17,0.06)" }}
          aria-hidden="true"
        >
          {nextNum}
        </span>
      )}
    </div>
  );
}

function Progress({ progress, total }: { progress: MotionValue<number>; total: number }) {
  return (
    <div className="flex items-center gap-3 md:gap-4 px-6 md:px-12 pb-10 md:pb-14 z-20">
      <span className="font-mono text-xs text-ink">01</span>
      <div className="flex-1 flex gap-1">
        {Array.from({ length: total }).map((_, i) => (
          <Seg key={i} progress={progress} index={i} total={total} />
        ))}
      </div>
      <span className="font-mono text-xs text-ink-soft">0{total}</span>
    </div>
  );
}

function Seg({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const start = index / total;
  const end = (index + 1) / total;
  const op = useTransform(progress, [start - 0.001, start, end, end + 0.001], [0.18, 1, 1, 0.18]);
  const bg = useTransform(progress, [start, end], ["#1A1611", "#1A1611"]);
  return (
    <motion.div className="flex-1 h-[3px] rounded-full" style={{ opacity: op, background: bg }} />
  );
}
