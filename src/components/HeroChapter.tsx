import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroChapterProps {
  onShopCollection: () => void;
  onOpenBulk: () => void;
}

export function HeroChapter({ onShopCollection, onOpenBulk }: HeroChapterProps) {
  const rootRef = useRef<HTMLElement>(null);
  const leftLeafRef = useRef<SVGSVGElement>(null);
  const rightLeafRef = useRef<SVGSVGElement>(null);
  const bowlRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clip-path split-line headline reveal on load
      gsap.fromTo(
        '.hero-clip-line',
        { clipPath: 'inset(100% 0% 0% 0%)', y: 42, opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power4.out',
          delay: 0.1,
        }
      );

      gsap.fromTo(
        '.hero-fade',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.45 }
      );

      // Curtain scale-down on central macro dates photograph
      if (bowlRef.current) {
        gsap.fromTo(
          bowlRef.current.querySelector('img'),
          { scale: 1.14 },
          { scale: 1.0, duration: 1.4, ease: 'power3.out' }
        );
      }

      // Parallax floating palm / olive leaves drifting slower than scroll
      if (leftLeafRef.current) {
        gsap.to(leftLeafRef.current, {
          y: 90,
          rotation: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (rightLeafRef.current) {
        gsap.to(rightLeafRef.current, {
          y: 120,
          rotation: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-[92vh] overflow-hidden bg-[#0D110C] pt-28 pb-16 md:pt-32 md:pb-24"
    >
      {/* Warm botanical radial atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 56%, rgba(217, 168, 78, 0.14) 0%, rgba(95, 115, 62, 0.08) 38%, rgba(13, 17, 12, 0) 70%)',
        }}
      />

      {/* Parallax Left Palm/Olive Frond SVG */}
      <svg
        ref={leftLeafRef}
        viewBox="0 0 220 340"
        className="pointer-events-none absolute -left-10 top-24 hidden w-48 text-[#5F733E]/35 lg:block xl:left-4 xl:w-60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M18 320 C48 220 96 140 190 22" />
        <path d="M62 232 C24 205 16 170 42 142 C64 166 70 198 62 232 Z" fill="currentColor" fillOpacity="0.22" />
        <path d="M98 175 C54 148 44 108 74 80 C98 106 106 142 98 175 Z" fill="currentColor" fillOpacity="0.26" />
        <path d="M135 120 C94 94 86 58 112 32 C136 58 142 90 135 120 Z" fill="currentColor" fillOpacity="0.22" />
        <path d="M84 208 C122 214 152 202 174 176 C144 168 110 180 84 208 Z" fill="currentColor" fillOpacity="0.18" />
        <path d="M118 148 C156 152 184 138 202 110 C172 104 140 118 118 148 Z" fill="currentColor" fillOpacity="0.22" />
      </svg>

      {/* Parallax Right Olive/Palm Leaf SVG */}
      <svg
        ref={rightLeafRef}
        viewBox="0 0 220 340"
        className="pointer-events-none absolute -right-10 bottom-10 hidden w-48 text-[#A3B18A]/28 lg:block xl:right-4 xl:w-60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M198 320 C166 215 114 130 28 24" />
        <path d="M152 224 C188 196 196 162 170 136 C148 160 144 192 152 224 Z" fill="currentColor" fillOpacity="0.2" />
        <path d="M116 166 C154 138 162 100 136 74 C114 100 108 134 116 166 Z" fill="currentColor" fillOpacity="0.24" />
        <path d="M132 198 C94 204 64 192 42 168 C72 160 106 172 132 198 Z" fill="currentColor" fillOpacity="0.18" />
        <path d="M96 138 C58 144 30 130 14 104 C44 98 74 112 96 138 Z" fill="currentColor" fillOpacity="0.2" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        {/* Monograph Micro-Label */}
        <div className="hero-fade mb-5 flex items-center justify-between border-b border-[#A3B18A]/20 pb-3 font-mono text-[11px] tracking-[0.22em] text-[#A3B18A] uppercase">
          <span>CHAPTER 01 · THE OPENING</span>
          <span className="text-[#D9A84E]">ORIGIN · 24.46° N · AL-MADINAH</span>
        </div>

        {/* Massive Split-Line Display Headline */}
        <div className="text-center">
          <h1 className="m-0 leading-[0.94] tracking-[-0.03em] text-[#F4F1E8]">
            <span className="clip-line-wrap">
              <span className="hero-clip-line inline-block font-[family-name:var(--font-display)] text-[clamp(2.5rem,7.8vw,6.4rem)] font-extrabold uppercase">
                ROYAL ARABIAN
              </span>
            </span>
            <span className="clip-line-wrap mt-1">
              <span className="hero-clip-line inline-flex flex-wrap items-baseline justify-center gap-x-4">
                <span className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,7.8vw,6.4rem)] font-extrabold uppercase">
                  HARVEST
                </span>
                <span className="font-[family-name:var(--font-serif)] text-[clamp(2.8rem,8.2vw,6.8rem)] font-medium italic text-[#D9A84E]">
                  in Madinah
                </span>
              </span>
            </span>
          </h1>

          <p className="hero-fade mx-auto mt-5 max-w-xl text-sm md:text-base leading-relaxed text-[#A3B18A]">
            Glossy, sun-cured Ajwa &amp; Safawi Khajoor—zero added sugar, hand-sorted within
            48 hours, and sealed in small batches for tables across India.
          </p>

          <div className="hero-fade mt-7 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              onClick={onShopCollection}
              className="inline-flex items-center gap-2.5 bg-[#D9A84E] px-7 py-3.5 text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#0D110C] hover:bg-[#e8bb66] transition-colors cursor-pointer"
            >
              Shop Collection <ArrowDownRight size={15} />
            </MagneticButton>
            <button
              onClick={onOpenBulk}
              className="border border-[#A3B18A]/35 bg-[#171E15]/60 px-6 py-3.5 text-xs font-mono uppercase tracking-[0.14em] text-[#F4F1E8] hover:border-[#D9A84E] hover:text-[#D9A84E] transition-colors cursor-pointer"
            >
              Bulk &amp; Gifting Desk
            </button>
          </div>
        </div>

        {/* Central Overhead Macro Ajwa & Safawi Bowl Visual */}
        <div
          ref={bowlRef}
          className="hero-fade relative mx-auto mt-10 max-w-3xl border border-[#D9A84E]/35 bg-[#171E15] p-3 md:p-4 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        >
          <div className="relative aspect-[16/9.5] overflow-hidden">
            <img
              src="/images/hero-dates.jpg"
              alt="Overhead bowl of glossy Arabian Ajwa and Safawi dates"
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(13,17,12,0.08) 45%, rgba(13,17,12,0.86) 100%)',
              }}
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#D9A84E] uppercase">
                  NEW HARVEST EDITION
                </div>
                <div className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl italic text-[#F4F1E8]">
                  Ajwa &amp; Safawi Reserve
                </div>
              </div>
              <div className="border border-[#D9A84E]/45 bg-[#0D110C]/85 px-3.5 py-1.5 font-mono text-xs tabular-nums text-[#F4F1E8]">
                500G · <span className="text-[#D9A84E] font-bold">₹1,050</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
