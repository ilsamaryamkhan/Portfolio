import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FadeIn from "./FadeIn";
import AnimatedText from "./AnimatedText";
import { ContactButton } from "./Buttons";
import { PROFILE, SKILL_GROUPS } from "../data/content";

const base = import.meta.env.BASE_URL;

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" className="px-5 sm:px-8 md:px-10 py-24 sm:py-28 md:py-32 max-w-6xl mx-auto">
      {/* Heading */}
      <FadeIn y={30}>
        <h2
          className="font-display font-black tracking-tight leading-none mb-12 sm:mb-16"
          style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
        >
          Hey!
        </h2>
      </FadeIn>

      {/* Three-column editorial layout: left intro / center image / right intro */}
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr_1fr] gap-8 md:gap-6 items-center">
        {/* Left intro */}
        <div className="order-2 md:order-1" style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.4rem)" }}>
          <AnimatedText
            text={PROFILE.aboutLeft}
            className="font-display font-medium leading-snug"
          />
        </div>

        {/* Center image — laptop panel, rounded like the reference */}
        <motion.div
          style={{ y: imgY }}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden
            w-[280px] sm:w-[340px] md:w-full max-w-[420px] aspect-[3/4]
            shadow-[0_30px_55px_rgba(26,22,17,0.18)] ring-1 ring-ink/10">
            <img
              src={`${base}images/about/laptop.jpg`}
              alt="Ilsa Maryam working at her laptop"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        </motion.div>

        {/* Right intro */}
        <div className="order-3 space-y-5" style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.15rem)" }}>
          <AnimatedText text={PROFILE.aboutRight1} className="text-ink-soft leading-relaxed" />
          <AnimatedText text={PROFILE.aboutRight2} className="text-ink-soft leading-relaxed" />
        </div>
      </div>

      {/* Tech stack — grouped */}
      <div className="mt-20 sm:mt-24">
        <FadeIn y={20}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay mb-3 text-center">
            What I work with
          </p>
          <h3
            className="font-display font-black tracking-tight leading-none text-ink text-center mb-10 sm:mb-14"
            style={{ fontSize: "clamp(2.2rem, 6vw, 4.5rem)" }}
          >
            Technical Skills
          </h3>
        </FadeIn>
        <div className="space-y-5 max-w-4xl mx-auto">
          {SKILL_GROUPS.map((group, i) => (
            <FadeIn key={group.label} delay={i * 0.06} y={16}>
              <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-5 items-start
                py-4 border-t border-ink/12">
                <p className="font-display font-semibold text-sm sm:text-base text-ink">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[0.7rem] sm:text-xs text-ink-soft border border-ink/15
                        rounded-full px-3 py-1 transition-colors hover:border-clay hover:text-clay"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="flex justify-center mt-14 sm:mt-16">
          <FadeIn delay={0.1} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
