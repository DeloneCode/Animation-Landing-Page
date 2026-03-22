import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const STATS: Stat[] = [
  { value: 140, suffix: "+", label: "Projects delivered" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
  { value: 4, suffix: "x", label: "Avg. ROI increase", prefix: "" },
  { value: 12, suffix: "y", label: "Years of craft" },
];

function CountUp({ target, suffix, prefix = "", onStart }: { target: number; suffix: string; prefix?: string; onStart: boolean }) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!onStart || hasRun.current) return;
    hasRun.current = true;

    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => setCount(Math.floor(obj.val)),
    });
  }, [onStart, target]);

  return (
    <span className="stat-number text-5xl md:text-6xl font-bold text-white tracking-tight">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 70%",
      onEnter: () => setTriggered(true),
    });

    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    const items = sectionRef.current?.querySelectorAll(".stat-item");
    if (items) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} id="stats" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={lineRef}
          className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-20 origin-left"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="stat-item opacity-0 text-center lg:text-left">
              <CountUp
                target={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
                onStart={triggered}
              />
              <p className="text-sm text-white/35 mt-3 tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mt-20" />
      </div>
    </section>
  );
}
