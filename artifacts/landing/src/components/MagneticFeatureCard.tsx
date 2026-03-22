import { useRef, MouseEvent } from "react";
import gsap from "gsap";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

export default function MagneticFeatureCard({ icon, title, description, index }: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const rect = card.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((relY - centerY) / centerY) * -8;
    const rotateY = ((relX - centerX) / centerX) * 8;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.3,
      ease: "power2.out",
      transformPerspective: 800,
    });

    gsap.to(glow, {
      x: relX - centerX,
      y: relY - centerY,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.6)",
    });

    gsap.to(glow, {
      x: 0,
      y: 0,
      opacity: 0,
      duration: 0.3,
    });
  };

  const handleMouseEnter = () => {
    const glow = glowRef.current;
    if (!glow) return;
    gsap.to(glow, { opacity: 1, duration: 0.3 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      data-cursor-expand
      className="feature-card relative rounded-2xl border border-white/8 bg-white/3 p-8 overflow-hidden"
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        animationDelay: `${index * 0.1}s`,
      }}
    >
      <div
        ref={glowRef}
        className="absolute w-48 h-48 rounded-full opacity-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          top: '50%',
          left: '50%',
          willChange: 'transform, opacity',
        }}
      />

      <div className="relative z-10">
        <div className="text-4xl mb-5">{icon}</div>
        <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-white/50">{description}</p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}
