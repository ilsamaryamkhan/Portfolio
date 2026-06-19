import { motion } from "framer-motion";
import Magnet from "./Magnet";
import FadeIn from "./FadeIn";
import { ContactButton } from "./Buttons";
import { PROFILE } from "../data/content";

const base = import.meta.env.BASE_URL;

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Community", href: "#community" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col" style={{ overflowX: "clip" }}>
      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-20"
      >
        <span className="font-display font-semibold text-lg md:text-xl tracking-tight">IM</span>
        <div className="flex gap-5 sm:gap-8 md:gap-10">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-ink text-xs sm:text-sm md:text-base font-medium uppercase tracking-wider
                transition-opacity duration-200 hover:opacity-60"
            >
              {l.label}
            </a>
          ))}
        </div>
      </motion.nav>

      {/* Main hero content */}
      <div className="relative flex-1 flex flex-col justify-end items-center px-6 md:px-10 pb-0">
        {/* Giant name — sits behind the bust, centered */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-0 pointer-events-none">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              className="display-grad font-display font-black uppercase tracking-tighter leading-[0.8]
                text-center w-full select-none px-2"
              style={{ fontSize: "clamp(3.2rem, 15vw, 15rem)" }}
            >
              Ilsa Maryam
            </motion.h1>
          </div>
        </div>

        {/* Bust portrait — magnetic, overlaps the name, centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative z-10 pointer-events-none flex items-end"
        >
          <Magnet padding={120} strength={5}>
            <img
              src={`${base}images/hero/bust.png`}
              alt="3D sculpted portrait of Ilsa Maryam"
              className="w-[210px] sm:w-[260px] md:w-[320px] lg:w-[380px] drop-shadow-[0_24px_36px_rgba(26,22,17,0.16)]"
              draggable={false}
            />
          </Magnet>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-ink-soft font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[240px] md:max-w-[300px]"
            style={{ fontSize: "clamp(0.7rem, 1.3vw, 1.1rem)" }}
          >
            {PROFILE.tagline}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
