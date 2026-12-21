import { useState } from 'react';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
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
    <footer id="contact" className="bg-[#0E3B2E] text-[#FBF8F2] pt-14 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Delicious Gold"
                className="h-10 w-10 rounded-full border border-[#C69335]/60 object-cover"
              />
              <div className="font-[family-name:var(--font-serif)] text-2xl font-bold tracking-wide">
                Delicious <span className="text-[#E09F3E]">GOLD</span>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#FBF8F2]/80">
              Authentic Al-Madinah Ajwa &amp; Safawi Khajoor—hand-sorted and hygienically packed
              for families, gifting, and wholesale trade across India.
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-[#FBF8F2]/85">
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-[#E09F3E]" /> care@deliciousgold.in
              </div>
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-[#E09F3E]" /> +91 98200 00000
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <div className="mb-3 text-xs font-bold tracking-[0.14em] text-[#E09F3E] uppercase">
              Collection
            </div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm text-[#FBF8F2]/85">
              <li>
                <a href="#signature-collection" className="hover:text-[#E09F3E] transition-colors">
                  Ajwa Dates (500g)
                </a>
              </li>
              <li>
                <a href="#signature-collection" className="hover:text-[#E09F3E] transition-colors">
                  Safawi Dates (500g)
                </a>
              </li>
              <li>
                <a href="#signature-collection" className="hover:text-[#E09F3E] transition-colors">
                  Ajwa Dates Combo (1kg)
                </a>
              </li>
              <li>
                <button
                  onClick={() => onOpenInquiry('wholesale')}
                  className="hover:text-[#E09F3E] transition-colors cursor-pointer"
                >
                  Wholesale &amp; Bulk Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <div className="mb-3 text-xs font-bold tracking-[0.14em] text-[#E09F3E] uppercase">
              Customer Care
            </div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm text-[#FBF8F2]/85">
              <li>
                <button
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-[#E09F3E] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-[#E09F3E] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('refund')}
                  className="hover:text-[#E09F3E] transition-colors cursor-pointer"
                >
                  Freshness &amp; Returns
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('shipping')}
                  className="hover:text-[#E09F3E] transition-colors cursor-pointer"
                >
                  Shipping &amp; COD Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="mb-3 text-xs font-bold tracking-[0.14em] text-[#E09F3E] uppercase">
              Harvest Newsletter
            </div>
            <p className="mb-3 text-sm text-[#FBF8F2]/80">
              Get notified when 1kg Ajwa Combo boxes restock &amp; receive festive gifting guides.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#C69335] bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-[#FBF8F2]">
                <CheckCircle2 size={15} className="text-[#E09F3E]" /> Subscribed to Delicious Gold!
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-wrap gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm text-[#FBF8F2] placeholder:text-[#FBF8F2]/60 focus:border-[#E09F3E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#C69335] px-5 py-2.5 text-sm font-bold text-[#1E1915] hover:bg-[#E09F3E] transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#FBF8F2]/70">
          <span>© {new Date().getFullYear()} Delicious Gold Foods India. All rights reserved.</span>
          <span>100% Authentic Arabian Dates · Pan-India Delivery</span>
        </div>
      </div>
    </footer>
  );
}
