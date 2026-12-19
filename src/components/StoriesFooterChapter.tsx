import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/products';
import type { InquiryMode, PolicyKey } from '../types/store';

gsap.registerPlugin(ScrollTrigger);

interface StoriesFooterChapterProps {
  onOpenInquiry: (mode: Exclude<InquiryMode, 'notify'>) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function StoriesFooterChapter({
  onOpenInquiry,
  onOpenPolicy,
}: StoriesFooterChapterProps) {
  const reviewsRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.story-review-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: reviewsRef.current,
            start: 'top 78%',
          },
        }
      );
    }, reviewsRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Chapter 06 Part A: Staggered Editorial Reviews on Moss Olive (#5F733E) */}
      <section ref={reviewsRef} className="bg-[#5F733E] py-20 md:py-24 text-[#F4F1E8]">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#F4F1E8]/20 pb-6">
            <div>
              <div className="font-mono text-[11px] tracking-[0.22em] text-[#F4F1E8]/80 uppercase">
                CHAPTER 06 · STORIES FROM INDIA
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
                TASTED{' '}
                <span className="font-[family-name:var(--font-serif)] italic font-medium lowercase text-[#0D110C] bg-[#D9A84E] px-2.5 py-0.5">
                  &amp; verified
                </span>
              </h2>
            </div>
            <div className="font-mono text-xs tracking-[0.16em] text-[#F4F1E8]/85 uppercase">
              4.9 / 5 Average Rating
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
            {TESTIMONIALS.map((t, idx) => (
              <blockquote
                key={t.id}
                className={`story-review-card m-0 flex flex-col justify-between gap-6 border border-[#F4F1E8]/20 bg-[#0D110C]/85 p-6 ${
                  idx === 1 ? 'md:mt-8' : ''
                }`}
              >
                <div>
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} fill="#D9A84E" color="#D9A84E" />
                    ))}
                  </div>
                  <p className="m-0 font-[family-name:var(--font-serif)] text-xl italic leading-relaxed text-[#F4F1E8]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="border-t border-[#A3B18A]/20 pt-4">
                  <div className="text-sm font-bold text-[#F4F1E8]">
                    {t.name} <span className="font-normal text-[#A3B18A]">· {t.city}</span>
                  </div>
                  <div className="mt-1 font-mono text-[10.5px] tracking-[0.14em] text-[#D9A84E] uppercase">
                    {t.edition}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 06 Part B: Obsidian Forest Footer with Newsletter & Massive Watermark */}
      <footer
        id="contact"
        className="overflow-hidden bg-[#0D110C] pt-16 pb-8 text-[#F4F1E8] border-t border-[#A3B18A]/20"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-10 pb-14 border-b border-[#A3B18A]/20 md:grid-cols-12">
            {/* Brand & Dispatch Desk */}
            <div className="md:col-span-4">
              <div className="font-mono text-[11px] tracking-[0.22em] text-[#D9A84E] uppercase">
                DELICIOUS GOLD INDIA
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A3B18A]">
                Single-origin Al-Madinah Ajwa &amp; Safawi Khajoor, cold-chain preserved and
                sealed hygienically for retail homes and wholesale partners.
              </p>
              <button
                onClick={() => onOpenInquiry('contact')}
                className="mt-5 border border-[#D9A84E]/60 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#D9A84E] hover:bg-[#D9A84E] hover:text-[#0D110C] transition-colors cursor-pointer"
              >
                WhatsApp &amp; Contact Desk
              </button>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2">
              <div className="font-mono text-[10.5px] tracking-[0.2em] text-[#A3B18A] uppercase mb-3">
                CHAPTERS
              </div>
              <ul className="m-0 list-none p-0 space-y-2 text-sm text-[#F4F1E8]/85">
                <li>
                  <a href="#origin" className="hover:text-[#D9A84E]">
                    Madinah Origin
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:text-[#D9A84E]">
                    Signature Dates
                  </a>
                </li>
                <li>
                  <a href="#compare" className="hover:text-[#D9A84E]">
                    Ajwa vs. Safawi
                  </a>
                </li>
                <li>
                  <a href="#b2b" className="hover:text-[#D9A84E]">
                    Bulk &amp; Gifting
                  </a>
                </li>
              </ul>
            </div>

            {/* Policies */}
            <div className="md:col-span-2">
              <div className="font-mono text-[10.5px] tracking-[0.2em] text-[#A3B18A] uppercase mb-3">
                POLICIES
              </div>
              <ul className="m-0 list-none p-0 space-y-2 text-sm text-[#F4F1E8]/85">
                <li>
                  <button
                    onClick={() => onOpenPolicy('privacy')}
                    className="hover:text-[#D9A84E] cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenPolicy('terms')}
                    className="hover:text-[#D9A84E] cursor-pointer"
                  >
                    Terms
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenPolicy('refund')}
                    className="hover:text-[#D9A84E] cursor-pointer"
                  >
                    Freshness Guarantee
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenPolicy('shipping')}
                    className="hover:text-[#D9A84E] cursor-pointer"
                  >
                    Pan-India Shipping
                  </button>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="md:col-span-4">
              <div className="font-mono text-[10.5px] tracking-[0.2em] text-[#D9A84E] uppercase mb-3">
                HARVEST DISPATCH LIST
              </div>
              <p className="text-sm text-[#A3B18A] mb-4">
                Receive priority alerts when Ajwa Combo (1kg) &amp; fresh seasonal batches land.
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 border border-[#5F733E] bg-[#171E15] px-4 py-2.5 font-mono text-xs text-[#F4F1E8]">
                  <Check size={14} className="text-[#D9A84E]" /> Registered for harvest updates.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="min-w-0 flex-1 border border-[#A3B18A]/35 bg-[#171E15] px-4 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#D9A84E] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] hover:bg-[#e8bb66] cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.12em] text-[#A3B18A] uppercase">
            <span>© {new Date().getFullYear()} Delicious Gold India</span>
            <span>care@deliciousgold.in · +91 98200 00000</span>
          </div>

          {/* Massive Editorial Watermark Typography */}
          <div className="mt-10 select-none overflow-hidden text-center">
            <div className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,11.5vw,9.4rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.04em] text-[#171E15]">
              DELICIOUS GOLD
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
