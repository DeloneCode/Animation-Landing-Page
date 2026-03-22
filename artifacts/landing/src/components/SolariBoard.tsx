import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,!?-";

interface SolariCharProps {
  char: string;
  size?: string;
}

function SolariChar({ char, size = "text-7xl md:text-8xl lg:text-9xl" }: SolariCharProps) {
  const topRef = useRef<HTMLDivElement>(null);
  const prevChar = useRef(char);
  const isAnimating = useRef(false);

  useEffect(() => {
    if (char === prevChar.current || isAnimating.current) return;

    const top = topRef.current;
    if (!top) return;

    isAnimating.current = true;

    const intermediateSteps = 6;
    const startIdx = CHARS.indexOf(prevChar.current.toUpperCase());
    const endIdx = CHARS.indexOf(char.toUpperCase());

    let step = 0;

    const runStep = () => {
      if (step >= intermediateSteps) {
        if (top) top.textContent = char === " " ? "\u00A0" : char.toUpperCase();
        prevChar.current = char;
        isAnimating.current = false;
        return;
      }

      const intermediateIdx = (startIdx + Math.floor(((endIdx - startIdx) / intermediateSteps) * step) + CHARS.length) % CHARS.length;
      const intermediateChar = CHARS[intermediateIdx];

      if (top) {
        gsap.fromTo(
          top,
          { rotateX: 0, opacity: 1 },
          {
            rotateX: -90,
            opacity: 0.5,
            duration: 0.06,
            ease: "power2.in",
            onComplete: () => {
              top.textContent = intermediateChar === " " ? "\u00A0" : intermediateChar;
              gsap.fromTo(
                top,
                { rotateX: 90, opacity: 0.5 },
                {
                  rotateX: 0,
                  opacity: 1,
                  duration: 0.06,
                  ease: "power2.out",
                  onComplete: () => {
                    step++;
                    setTimeout(runStep, 30);
                  },
                }
              );
            },
          }
        );
      }
    };

    runStep();
  }, [char]);

  const displayChar = char === " " ? "\u00A0" : char.toUpperCase();

  return (
    <div
      className={`split-flap-char ${size} font-mono font-bold text-white`}
      style={{ width: char === " " ? '0.5em' : '0.62em', height: '1.1em', perspective: '600px' }}
    >
      <div
        ref={topRef}
        className="split-flap-top"
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformOrigin: 'center',
          willChange: 'transform',
        }}
      >
        {displayChar}
      </div>
    </div>
  );
}

interface SolariWordProps {
  word: string;
  maxLength: number;
}

function SolariWord({ word, maxLength }: SolariWordProps) {
  const padded = word.toUpperCase().padEnd(maxLength, " ");
  const chars = padded.slice(0, maxLength).split("");

  return (
    <div className="split-flap-container flex-wrap justify-center" style={{ gap: '3px' }}>
      {chars.map((ch, i) => (
        <SolariChar key={i} char={ch} />
      ))}
    </div>
  );
}

const WORDS = ["DESIGN", "BUILD", "SHIP", "INNOVATE", "CREATE", "LAUNCH"];

export default function SolariBoard() {
  const [wordIndex, setWordIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const maxLength = Math.max(...WORDS.map((w) => w.length));

  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: "power3.out" }
    );

    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="opacity-0">
      <SolariWord word={WORDS[wordIndex]} maxLength={maxLength} />
    </div>
  );
}
