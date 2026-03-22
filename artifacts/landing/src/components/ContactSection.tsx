import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SVGTextAnimation from "./SVGTextAnimation";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );

    gsap.to(orbRef.current, {
      scale: 1.2,
      duration: 4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="relative py-40 px-6 overflow-hidden">
      <div
        ref={orbRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 65%)',
          filter: 'blur(30px)',
        }}
      />

      <div ref={contentRef} className="opacity-0 relative z-10 max-w-4xl mx-auto text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-white/25 mb-4">Ready?</p>
        <SVGTextAnimation text="Let's build." />

        <p className="text-sm text-white/40 mt-6 mb-12 max-w-md mx-auto leading-relaxed">
          Great work starts with a conversation. Tell us about your project and let's make something remarkable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:hello@studio.com"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-black text-sm font-semibold tracking-wide px-10 py-5 rounded-full hover:bg-white/90 transition-all duration-300"
          >
            <span>Start a conversation</span>
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </a>
          <a
            href="#"
            className="w-full sm:w-auto inline-flex items-center justify-center text-sm text-white/40 hover:text-white tracking-wide px-8 py-5 transition-colors duration-300"
          >
            View case studies
          </a>
        </div>

        <div className="mt-20 pt-12 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/25 tracking-wide">
          <div className="flex items-center gap-6">
            <span className="uppercase tracking-[0.2em]">Studio © 2025</span>
            <span>·</span>
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
          </div>
          <div className="flex items-center gap-6">
            {["Twitter", "Dribbble", "GitHub", "LinkedIn"].map((link) => (
              <a key={link} href="#" className="hover:text-white/60 transition-colors uppercase tracking-[0.15em]">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
