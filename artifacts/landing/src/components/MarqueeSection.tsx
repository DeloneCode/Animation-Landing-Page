import { useEffect, useRef } from "react";
import gsap from "gsap";

const BRANDS = ["Strategy", "Identity", "Motion", "Web", "Mobile", "Branding", "UX Research", "Systems", "3D", "Editorial"];

export default function MarqueeSection() {
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tracks = [track1Ref.current, track2Ref.current];

    tracks.forEach((track, i) => {
      if (!track) return;
      const dir = i % 2 === 0 ? "-50%" : "0%";
      const start = i % 2 === 0 ? "0%" : "-50%";

      gsap.fromTo(
        track,
        { x: start },
        {
          x: dir,
          duration: 30 + i * 5,
          ease: "none",
          repeat: -1,
        }
      );
    });
  }, []);

  const items = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <div className="py-16 overflow-hidden border-y border-white/6">
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, hsl(0,0%,4%) 0%, transparent 100%)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(270deg, hsl(0,0%,4%) 0%, transparent 100%)' }} />

        <div className="mb-4 overflow-hidden">
          <div ref={track1Ref} className="marquee-track">
            {items.map((item, i) => (
              <span key={i} className="text-xs tracking-[0.25em] uppercase text-white/20 flex-shrink-0">
                {item}
                <span className="mx-6 text-white/10">·</span>
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div ref={track2Ref} className="marquee-track" style={{ transform: 'translateX(-50%)' }}>
            {items.map((item, i) => (
              <span key={i} className="text-xs tracking-[0.25em] uppercase text-white/12 flex-shrink-0">
                {item}
                <span className="mx-6 text-white/8">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
