import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { SUPPLY_CITIES } from '../data/products';
import type { InquiryMode, PolicyKey } from '../types/store';

interface FooterProps {
  onOpenInquiry: (mode: Exclude<InquiryMode, 'notify'>) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function Footer({ onOpenInquiry, onOpenPolicy }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1F2021] text-white">
      {/* Exotic Crate Style "Our Supply Network" Pan-India Band */}
      <div className="border-b border-white/10 bg-[#27292B] py-7">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#FFC837] uppercase">
            <MapPin size={14} className="text-[#6AAF50]" /> Our Supply Network (Pan-India D2C &amp; Bulk Delivery)
          </div>
          <div className="flex flex-wrap gap-2">
            {SUPPLY_CITIES.map((city) => (
              <span
                key={city}
                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11.5px] text-white/80"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main 4-Column Exotic Crate Footer */}
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Delicious Gold"
                className="h-10 w-10 rounded-full border border-[#6AAF50]/60 object-cover"
              />
              <div className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight">
                DELICIOUS <span className="text-[#6AAF50]">GOLD</span>
              </div>
            </div>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-white/75">
              Authentic Al-Madinah Ajwa &amp; Safawi Khajoor—hand-sorted and hygienically packed
              for families, gifting, and wholesale trade across India.
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-[#6AAF50]" /> care@deliciousgold.in
              </div>
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-[#6AAF50]" /> +91 98200 00000
              </div>
            </div>
          </div>

          {/* Categories & Services */}
          <div>
            <div className="mb-3 text-xs font-bold tracking-[0.14em] text-[#FFC837] uppercase">
              Categories
            </div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm text-white/80">
              <li>
                <a href="#signature-collection" className="hover:text-[#6AAF50] transition-colors">
                  Ajwa Dates (500g)
                </a>
              </li>
              <li>
                <a href="#signature-collection" className="hover:text-[#6AAF50] transition-colors">
                  Safawi Dates (500g)
                </a>
              </li>
              <li>
                <a href="#signature-collection" className="hover:text-[#6AAF50] transition-colors">
                  Ajwa Dates Combo (1kg)
                </a>
              </li>
              <li>
                <button
                  onClick={() => onOpenInquiry('corporate')}
                  className="hover:text-[#6AAF50] transition-colors cursor-pointer"
                >
                  Corporate &amp; Festive Hampers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenInquiry('wholesale')}
                  className="hover:text-[#6AAF50] transition-colors cursor-pointer"
                >
                  Wholesale &amp; Bulk Cartons
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <div className="mb-3 text-xs font-bold tracking-[0.14em] text-[#FFC837] uppercase">
              Customer Care
            </div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm text-white/80">
              <li>
                <button
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-[#6AAF50] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-[#6AAF50] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('refund')}
                  className="hover:text-[#6AAF50] transition-colors cursor-pointer"
                >
                  Freshness &amp; Returns
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('shipping')}
                  className="hover:text-[#6AAF50] transition-colors cursor-pointer"
                >
                  Shipping &amp; COD Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="mb-3 text-xs font-bold tracking-[0.14em] text-[#FFC837] uppercase">
              Trade &amp; Harvest Updates
            </div>
            <p className="mb-3 text-xs sm:text-sm text-white/75">
              Receive fresh-lot harvest arrivals, 1kg combo restock alerts &amp; festive wholesale
              price sheets.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#6AAF50] bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white">
                <CheckCircle2 size={15} className="text-[#6AAF50]" /> Subscribed to Delicious Gold!
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-wrap gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white placeholder:text-white/60 focus:border-[#6AAF50] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#6AAF50] px-4 py-2 text-xs font-bold text-white hover:bg-[#82C341] hover:text-[#1F2021] transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/65">
          <div>
            © {new Date().getFullYear()} Delicious Gold Foods India. Authentic Al-Madinah Harvest.
          </div>
          <div>FSSAI Verified · GST Trade Invoicing · Secure UPI / Card / COD</div>
        </div>
      </div>
    </footer>
  );
}
