import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SVGTextAnimationProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function SVGTextAnimation({ text, className = "", delay = 0 }: SVGTextAnimationProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const textEl = pathRef.current;
    if (!svg || !textEl) return;

    gsap.fromTo(
      textEl,
      { strokeDashoffset: 1500, opacity: 0.2 },
      {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 2,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: svg,
          start: "top 85%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      textEl,
      { fillOpacity: 0 },
      {
        fillOpacity: 1,
        duration: 1.5,
        delay: delay + 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: svg,
          start: "top 85%",
          once: true,
        },
      }
    );
  }, [delay]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 900 120"
      className={`w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible' }}
    >
      <text
        ref={pathRef}
        x="50%"
        y="80"
        textAnchor="middle"
        fontSize="88"
        fontFamily="var(--app-font-sans)"
        fontWeight="800"
        letterSpacing="-2"
        fill="white"
        fillOpacity="0"
        stroke="white"
        strokeWidth="0.8"
        strokeDasharray="1500"
        strokeDashoffset="1500"
        style={{ willChange: 'stroke-dashoffset' }}
      >
        {text}
      </text>
    </svg>
  );
}
