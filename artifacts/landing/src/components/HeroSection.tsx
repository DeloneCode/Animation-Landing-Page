import { useEffect, useRef } from "react";
import gsap from "gsap";
import SolariBoard from "./SolariBoard";

export default function HeroSection() {
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 });

    tl.fromTo(
      labelRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
        "-=0.3"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1 },
        "-=0.2"
      );

    gsap.to(scrollRef.current, {
      y: 8,
      duration: 1.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(255,255,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 60%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div ref={labelRef} className="opacity-0 inline-flex items-center gap-2 border border-white/12 rounded-full px-4 py-2 mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
          <span className="text-xs tracking-[0.2em] uppercase text-white/50">
            Creative Studio — Est. 2025
          </span>
        </div>

        <div className="mb-6">
          <p className="text-xs tracking-[0.3em] uppercase text-white/30 mb-4">
            We help you
          </p>
          <SolariBoard />
        </div>

        <p
          ref={subtitleRef}
          className="opacity-0 text-base md:text-lg text-white/40 max-w-lg mx-auto leading-relaxed mt-8"
        >
          Crafting digital experiences that move people. Minimal by design, powerful by nature.
        </p>

        <div ref={ctaRef} className="opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <a
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-black text-sm font-semibold tracking-wide px-8 py-4 rounded-full hover:bg-white/90 transition-colors duration-300"
          >
            Explore Work
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center text-sm text-white/60 hover:text-white tracking-wide px-8 py-4 transition-colors duration-300"
          >
            Start a project
          </a>
        </div>
      </div>

      <div ref={scrollRef} className="opacity-0 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.25em] uppercase text-white/25">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/3"
            style={{
              width: `${400 + i * 200}px`,
              height: `${400 + i * 200}px`,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
    </section>
  );
}
