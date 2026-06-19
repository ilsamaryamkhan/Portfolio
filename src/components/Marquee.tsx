import { useRef, useEffect, useState } from "react";
import { MARQUEE_ROW1, MARQUEE_ROW2 } from "../data/content";

export default function Marquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const [scrollDriven, setScrollDriven] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 640px)").matches;
    // On small screens or reduced motion, use CSS auto-scroll instead of scroll-driven
    setScrollDriven(!small && !reduce);
  }, []);

  useEffect(() => {
    if (!scrollDriven) return;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - top + window.innerHeight) * 0.3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollDriven]);

  const row1 = [...MARQUEE_ROW1, ...MARQUEE_ROW1, ...MARQUEE_ROW1];
  const row2 = [...MARQUEE_ROW2, ...MARQUEE_ROW2, ...MARQUEE_ROW2];

  return (
    <section
      ref={sectionRef}
      className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
      aria-label="Community and event highlights"
    >
      <Row
        images={row1}
        transform={scrollDriven ? `translateX(${offset - 600}px)` : undefined}
        autoClass={!scrollDriven ? "marquee-auto-right" : ""}
      />
      <div className="h-3" />
      <Row
        images={row2}
        transform={scrollDriven ? `translateX(${-(offset - 600)}px)` : undefined}
        autoClass={!scrollDriven ? "marquee-auto-left" : ""}
      />
    </section>
  );
}

function Row({
  images,
  transform,
  autoClass,
}: {
  images: string[];
  transform?: string;
  autoClass: string;
}) {
  return (
    <div className="flex gap-3 w-max" style={{ transform, willChange: "transform" }}>
      <div className={`flex gap-3 ${autoClass}`}>
        {images.map((src, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden shrink-0"
            style={{ width: 360, height: 232 }}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
