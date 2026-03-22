import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticFeatureCard from "./MagneticFeatureCard";
import SVGTextAnimation from "./SVGTextAnimation";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: "◈",
    title: "Precision Design",
    description: "Every pixel deliberate. Every interaction purposeful. We obsess over the details so you don't have to.",
  },
  {
    icon: "◎",
    title: "Motion First",
    description: "Animation is not decoration — it is communication. We build interfaces that breathe and respond.",
  },
  {
    icon: "△",
    title: "System Thinking",
    description: "Scalable design systems that grow with your product. Consistent. Accessible. Future-proof.",
  },
  {
    icon: "□",
    title: "Performance",
    description: "Beautiful doesn't mean slow. Our code ships at the speed of thought, every time.",
  },
  {
    icon: "○",
    title: "Collaboration",
    description: "We embed into your team. Transparent process, shared ownership, extraordinary outcomes.",
  },
  {
    icon: "✦",
    title: "Ownership",
    description: "You leave with the assets, the code, and the knowledge. No black boxes, no lock-in.",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const customCursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = cardsRef.current?.querySelectorAll(".feature-card");
    if (cards) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
        }
      );
    }

    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
        },
      }
    );

    const section = sectionRef.current;
    const customCursor = customCursorRef.current;
    if (!section || !customCursor) return;

    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        gsap.to(customCursor, {
          x,
          y,
          duration: 0.4,
          ease: "power2.out",
        });
      });
    };

    const onEnter = () => {
      gsap.to(customCursor, { scale: 1, opacity: 1, duration: 0.3 });
    };

    const onLeave = () => {
      gsap.to(customCursor, { scale: 0, opacity: 0, duration: 0.3 });
    };

    section.addEventListener("mousemove", onMouseMove);
    section.addEventListener("mouseenter", onEnter);
    section.addEventListener("mouseleave", onLeave);

    return () => {
      section.removeEventListener("mousemove", onMouseMove);
      section.removeEventListener("mouseenter", onEnter);
      section.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-32 px-6 overflow-hidden"
    >
      <div
        ref={customCursorRef}
        className="absolute w-20 h-20 rounded-full border border-white/30 pointer-events-none z-30 hidden md:flex items-center justify-center"
        style={{
          transform: 'translate(-50%, -50%)',
          opacity: 0,
          scale: 0,
          backdropFilter: 'blur(4px)',
          background: 'rgba(255,255,255,0.04)',
        }}
      >
        <span className="text-[9px] tracking-[0.15em] uppercase text-white/70">View</span>
      </div>

      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="opacity-0 mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-white/25 mb-4">What we do</p>
          <SVGTextAnimation text="Features" className="max-w-lg" />
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {FEATURES.map((feature, i) => (
            <MagneticFeatureCard key={i} {...feature} index={i} />
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 left-0 w-px h-40 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-px h-40 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-1/2" />
    </section>
  );
}
