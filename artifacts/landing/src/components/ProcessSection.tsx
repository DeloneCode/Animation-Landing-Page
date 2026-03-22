import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SVGTextAnimation from "./SVGTextAnimation";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "Deep-dive into your vision, users, and competitive landscape. We ask the uncomfortable questions.",
  },
  {
    num: "02",
    title: "Define",
    desc: "Transform insights into a clear strategy. Scope, structure, and success criteria — aligned.",
  },
  {
    num: "03",
    title: "Design",
    desc: "Rapid iteration from wireframes to high-fidelity. Motion-first, accessibility-always.",
  },
  {
    num: "04",
    title: "Deliver",
    desc: "Production-ready code, documentation, and handoff. You own everything.",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = stepsRef.current?.querySelectorAll(".process-step");
    if (steps) {
      gsap.fromTo(
        steps,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stepsRef.current,
            start: "top 80%",
          },
        }
      );
    }

    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="process" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-white/25 mb-4">How we work</p>
          <SVGTextAnimation text="Process" delay={0} />
        </div>

        <div ref={stepsRef} className="relative">
          <div
            ref={lineRef}
            className="absolute left-[2.3rem] top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent origin-top hidden md:block"
          />

          <div className="space-y-0">
            {STEPS.map((step, i) => (
              <div
                key={i}
                className="process-step opacity-0 group flex items-start gap-8 py-10 border-b border-white/6 last:border-0 hover:border-white/12 transition-colors duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full border border-white/10 group-hover:border-white/30 flex items-center justify-center transition-colors duration-300">
                  <span className="text-xs font-mono text-white/40 group-hover:text-white/80 transition-colors duration-300">
                    {step.num}
                  </span>
                </div>

                <div className="flex-1 pt-2">
                  <div className="flex items-center gap-4 mb-3">
                    <h3 className="text-2xl font-bold text-white tracking-tight">{step.title}</h3>
                    <div className="flex-1 h-px bg-white/6 group-hover:bg-white/15 transition-colors duration-300" />
                    <svg
                      className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-all duration-300 group-hover:translate-x-1"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-sm text-white/40 leading-relaxed max-w-xl">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
