import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const NAV_LINKS = ["Features", "Process", "Stats", "Contact"];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    gsap.fromTo(
      nav,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: "power3.out" }
    );

    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-500 ${
        scrolled ? "nav-blur border-b border-white/8 bg-black/40" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="text-sm font-semibold tracking-[0.2em] text-white uppercase">
          Studio
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-xs tracking-[0.15em] uppercase text-white/50 hover:text-white transition-colors duration-300"
            >
              {link}
            </button>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:block text-xs tracking-[0.15em] uppercase border border-white/20 hover:border-white/60 text-white px-5 py-2.5 rounded-full transition-all duration-300 hover:bg-white hover:text-black"
        >
          Get Started
        </a>

        <button className="md:hidden flex flex-col gap-1.5 p-2">
          <span className="block w-5 h-px bg-white" />
          <span className="block w-5 h-px bg-white" />
        </button>
      </div>
    </nav>
  );
}
