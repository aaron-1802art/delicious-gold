import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Globe,
  MessageCircle,
  PackageCheck,
  Send,
  Star,
  Truck,
} from 'lucide-react';
import { TESTIMONIALS } from '../data/products';

interface B2BAndTrustSectionProps {
  onShowToast?: (msg: string) => void;
}

export function B2BAndTrustSection({ onShowToast }: B2BAndTrustSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Wholesale Cartons (10kg - 500kg)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleDirectEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    onShowToast?.('Bulk enquiry received! Our trade desk will call you shortly.');
  };

  return (
    <div className="bg-white">
      {/* 4 Icon Trust Badges Strip */}
      <section className="border-b border-[#EFE8DC] bg-[#F8F9FA] py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: Globe, title: 'Direct Importer', sub: 'Al-Madinah origin lots' },
              { icon: PackageCheck, title: 'Hygienic Packing', sub: 'Food-grade sealed jars' },
              { icon: Award, title: 'FSSAI Certified', sub: 'Zero added sugar syrup' },
              { icon: Truck, title: '24h Dispatch', sub: 'Pan-India delivery' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-[#EFE8DC] bg-white p-4 shadow-2xs"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF6E6] text-[#3F730A]">
                    <Icon size={19} />
                  </span>
                  <div>
                    <div className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2021]">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#7A7A7A] mt-0.5">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section — Exotic Crate Style Grid */}
      <section id="testimonials" className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-9 text-center">
            <div className="font-[family-name:var(--font-hand)] text-2xl sm:text-3xl font-bold text-[#6AAF50]">
              trusted by buyers &amp; families
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#1F2021]">
              Testimonials
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t, idx) => (
              <motion.article
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-[#EFE8DC] bg-[#F8F9FA] p-5 shadow-2xs"
              >
                <div>
                  <div className="mb-3 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="#FFC837" color="#FFC837" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#414141]">&ldquo;{t.quote}&rdquo;</p>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-[#E6E0D4] pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#6AAF50] font-[family-name:var(--font-display)] text-xs font-extrabold text-white">
                    {t.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2021]">
                      {t.name}
                    </div>
                    <div className="truncate text-[11px] font-medium text-[#7A7A7A]">
                      {t.city} · {t.product}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Get in Touch — Inline B2B / Wholesale Form + Photo Split (Exotic Crate Section 17-18) */}
      <section
        id="get-in-touch"
        className="border-t border-[#EFE8DC] bg-[#FFF0CA]/55 py-14 md:py-16"
      >
        <div id="b2b-banners" className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#F2DC9F] bg-white p-6 sm:p-10 shadow-sm lg:grid-cols-12">
            {/* Left Inline Form */}
            <div className="lg:col-span-7">
              <div className="font-[family-name:var(--font-hand)] text-2xl sm:text-3xl font-bold text-[#6AAF50]">
                b2b, corporate gifting &amp; wholesale
              </div>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#1F2021]">
                Get in touch
              </h2>
              <p className="mt-2 text-sm text-[#414141]">
                Enquire directly for MOQ pricing, GST billing, corporate Diwali/Eid hampers, or
                wholesale carton dispatch across India.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-[#6AAF50] bg-[#EBF6E6] p-6">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-extrabold text-[#3F730A]">
                    <CheckCircle2 size={20} /> Enquiry Sent Successfully!
                  </div>
                  <p className="mt-2 text-sm text-[#414141]">
                    Thank you, <strong>{name}</strong>. Our trade team will reach out on{' '}
                    <strong>{phone}</strong> within 2 business hours with rate sheets and stock
                    availability.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-4 rounded-full bg-[#6AAF50] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Submit Another Requirement
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDirectEnquiry} className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name / Company *"
                    className="w-full rounded-xl border border-[#E6E0D4] bg-[#F8F9FA] px-4 py-3 text-sm text-[#1F2021] focus:border-[#6AAF50] focus:bg-white focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number *"
                    className="w-full rounded-xl border border-[#E6E0D4] bg-[#F8F9FA] px-4 py-3 text-sm text-[#1F2021] focus:border-[#6AAF50] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address (Optional)"
                    className="w-full rounded-xl border border-[#E6E0D4] bg-[#F8F9FA] px-4 py-3 text-sm text-[#1F2021] focus:border-[#6AAF50] focus:bg-white focus:outline-none"
                  />
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full rounded-xl border border-[#E6E0D4] bg-[#F8F9FA] px-4 py-3 text-sm text-[#1F2021] focus:border-[#6AAF50] focus:bg-white focus:outline-none"
                  >
                    <option>Wholesale Cartons (10kg - 500kg)</option>
                    <option>Corporate &amp; Festive Gifting (25+ Boxes)</option>
                    <option>Retail Distribution / Supermarket Supply</option>
                    <option>Customer Care / Order Support</option>
                  </select>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention required variety (Ajwa / Safawi), weight, city & timeline..."
                    className="sm:col-span-2 w-full rounded-xl border border-[#E6E0D4] bg-[#F8F9FA] px-4 py-3 text-sm text-[#1F2021] focus:border-[#6AAF50] focus:bg-white focus:outline-none"
                  />
                  <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#6AAF50] px-7 py-3 text-sm font-bold text-white hover:bg-[#3F730A] transition-colors cursor-pointer"
                    >
                      <Send size={15} /> Send Bulk Enquiry
                    </button>
                    <a
                      href={`https://wa.me/919820000000?text=${encodeURIComponent(
                        `Hello Delicious Gold Team, I would like bulk rates for ${inquiryType}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#6AAF50] bg-white px-5 py-2.5 text-sm font-bold text-[#3F730A] hover:bg-[#EBF6E6] transition-colors"
                    >
                      <MessageCircle size={15} /> Chat on WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#EFE8DC] bg-[#FFF0CA] p-3">
                <img
                  src="/images/gift-hamper.jpg"
                  alt="Delicious Gold Bulk Cartons and Corporate Hampers"
                  className="aspect-[4/3.6] w-full rounded-xl object-cover"
                />
                <div className="mt-3 rounded-xl bg-white p-4 text-xs text-[#414141] space-y-1">
                  <div className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2021]">
                    Pan-India Trade &amp; Distribution Desk
                  </div>
                  <div>Dispatch Hubs: Mumbai · Delhi NCR · Bengaluru · Hyderabad</div>
                  <div className="font-semibold text-[#3F730A]">
                    Average Wholesale Response Time: Under 2 Hours
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
