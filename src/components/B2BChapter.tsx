import { ArrowUpRight, Building2, Gift, PackageCheck, ShieldCheck, Truck, Award } from 'lucide-react';
import { SUPPLY_CITIES } from '../data/products';
import type { InquiryMode } from '../types/store';
import { MagneticButton } from './MagneticButton';

interface B2BChapterProps {
  onOpenInquiry: (mode: Exclude<InquiryMode, 'notify'>) => void;
}

export function B2BChapter({ onOpenInquiry }: B2BChapterProps) {
  const repeatedCities = [...SUPPLY_CITIES, ...SUPPLY_CITIES];

  return (
    <section id="b2b" className="bg-[#0D110C] py-20 md:py-28 text-[#F4F1E8]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-12 border-b border-[#A3B18A]/20 pb-6">
          <div className="font-mono text-[11px] tracking-[0.22em] text-[#D9A84E] uppercase">
            CHAPTER 05 · GIFTING &amp; BULK SUPPLY
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
            ENTERPRISE{' '}
            <span className="font-[family-name:var(--font-serif)] italic font-medium lowercase text-[#D9A84E]">
              &amp; bespoke
            </span>{' '}
            ORDERS
          </h2>
        </div>

        {/* 2 Editorial Split B2B Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-8 border border-[#D9A84E]/35 bg-[#171E15] p-7 md:p-9">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[#D9A84E] uppercase">
                <span className="inline-flex items-center gap-2">
                  <Gift size={14} /> 01 · CONCIERGE GIFTING
                </span>
                <span>20 – 2,500+ BOXES</span>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold uppercase text-[#F4F1E8]">
                Festive &amp; Corporate Gifting
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A3B18A]">
                Custom gold-stamped sleeves, personalized greetings, and staggered multi-address
                corporate deliveries for Diwali, Eid, weddings, and executive teams.
              </p>
            </div>
            <div>
              <MagneticButton
                onClick={() => onOpenInquiry('corporate')}
                className="inline-flex items-center gap-2 bg-[#D9A84E] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] hover:bg-[#e8bb66] transition-colors cursor-pointer"
              >
                Inquire for Gifting <ArrowUpRight size={15} />
              </MagneticButton>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 border border-[#A3B18A]/28 bg-[#171E15] p-7 md:p-9">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[#A3B18A] uppercase">
                <span className="inline-flex items-center gap-2">
                  <Building2 size={14} className="text-[#D9A84E]" /> 02 · TRADE &amp; HORECA
                </span>
                <span className="text-[#D9A84E]">10KG – 500KG+</span>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold uppercase text-[#F4F1E8]">
                Wholesale &amp; Bulk Supply
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A3B18A]">
                Direct importer pricing on cold-stored cartons of Grade-A Medina Ajwa &amp; Safawi
                dates for gourmet grocers, hospitality kitchens, and regional distributors.
              </p>
            </div>
            <div>
              <button
                onClick={() => onOpenInquiry('wholesale')}
                className="inline-flex items-center gap-2 border border-[#D9A84E] bg-transparent px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#D9A84E] hover:bg-[#D9A84E] hover:text-[#0D110C] transition-colors cursor-pointer"
              >
                Request Wholesale Quote <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Minimal 4-Badge Trust Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#A3B18A]/20 py-6 md:grid-cols-4">
          {[
            { icon: Award, label: 'FSSAI Certified' },
            { icon: PackageCheck, label: 'Hygienically Packed' },
            { icon: ShieldCheck, label: 'Direct Import' },
            { icon: Truck, label: 'Pan-India Shipping' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3">
                <Icon size={18} className="shrink-0 text-[#D9A84E]" />
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#F4F1E8]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* City Supply-Network Marquee */}
        <div className="mt-8 overflow-hidden border border-[#A3B18A]/20 bg-[#171E15] py-3.5">
          <div className="marquee-track items-center gap-8 font-mono text-xs tracking-[0.22em] text-[#A3B18A]">
            {repeatedCities.map((city, i) => (
              <span key={`${city}-${i}`} className="inline-flex items-center gap-8">
                <span className="text-[#F4F1E8]">{city}</span>
                <span className="text-[#D9A84E]">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
