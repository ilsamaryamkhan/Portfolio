import { useRef } from "react";
import { motion, useScroll } from "framer-motion";

// Each character fades from 0.2 -> 1 opacity based on scroll progress.
export default function AnimatedText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = text.split(" ");
  let charIndex = 0;
  const total = text.replace(/ /g, "").length;

  return (
    <p ref={ref} className={className}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((char, ci) => {
            const start = charIndex / total;
            const end = (charIndex + 1) / total;
            charIndex++;
            return (
              <Char key={ci} progress={scrollYProgress} range={[start, end]}>
                {char}
              </Char>
            );
          })}
          {wi < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </p>
  );
}

function Char({
  children,
  progress,
  range,
}: {
  children: React.ReactNode;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  return (
    <span className="relative inline-block">
      <span className="opacity-20">{children}</span>
      <motion.span
        className="absolute left-0 top-0"
        style={{
          opacity: useTransformRange(progress, range),
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

import { useTransform } from "framer-motion";
function useTransformRange(
  progress: ReturnType<typeof useScroll>["scrollYProgress"],
  range: [number, number]
) {
  return useTransform(progress, range, [0, 1]);
}
