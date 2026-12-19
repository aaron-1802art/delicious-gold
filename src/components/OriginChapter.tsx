import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ORIGIN_SPREAD } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

export function OriginChapter() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth background transition from Obsidian Forest (#0D110C) to Moss Olive (#5F733E)
      gsap.fromTo(
        sectionRef.current,
        { backgroundColor: '#0D110C' },
        {
          backgroundColor: '#5F733E',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 25%',
            scrub: true,
          },
        }
      );

      // Staggered parallax shifts & image curtain scale-down per card
      const cards = gsap.utils.toArray<HTMLElement>('.origin-spread-card');
      cards.forEach((card) => {
        const speed = Number(card.dataset.speed ?? 28);
        const img = card.querySelector('.origin-curtain-img');
        const copy = card.querySelector('.origin-copy');

        gsap.to(card, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.14 },
            {
              scale: 1.0,
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 82%',
              },
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#5F733E] py-20 md:py-28 text-[#F4F1E8]"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#F4F1E8]/20 pb-6">
          <div>
            <div className="font-mono text-[11px] tracking-[0.22em] text-[#F4F1E8]/80 uppercase">
              CHAPTER 02 · THE ORIGIN SCROLL
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
              FROM <span className="font-[family-name:var(--font-serif)] italic font-medium lowercase text-[#0D110C] bg-[#D9A84E] px-2.5 py-0.5">grove</span> TO JAR
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#F4F1E8]/85">
            Every Delicious Gold harvest follows a strict 48-hour cold-chain discipline—preserving
            delicate skin softness without chemical shine.
          </p>
        </div>

        {/* Staggered 3-Card Parallax Editorial Spread */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start">
          {ORIGIN_SPREAD.map((item, idx) => (
            <article
              key={item.index}
              data-speed={item.speed}
              className={`origin-spread-card border border-[#F4F1E8]/20 bg-[#0D110C]/25 p-4 backdrop-blur-xs ${
                idx === 1 ? 'md:mt-10' : idx === 2 ? 'md:mt-4' : ''
              }`}
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] tracking-[0.18em] text-[#F4F1E8]/80">
                <span>{item.meta}</span>
                <span className="text-[#D9A84E] font-bold">{item.index}</span>
              </div>

              <div className="aspect-[4/4.3] overflow-hidden border border-[#F4F1E8]/15 bg-[#171E15]">
                <img
                  src={item.image}
                  alt={`${item.title} ${item.italicTitle}`}
                  className="origin-curtain-img h-full w-full object-cover"
                />
              </div>

              <div className="origin-copy pt-5 pb-2">
                <h3 className="m-0 text-2xl md:text-[28px] leading-tight text-[#F4F1E8]">
                  <span className="font-[family-name:var(--font-display)] font-bold uppercase tracking-tight">
                    {item.title}
                  </span>{' '}
                  <span className="font-[family-name:var(--font-serif)] italic font-medium text-[#D9A84E]">
                    {item.italicTitle}
                  </span>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F4F1E8]/85">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
