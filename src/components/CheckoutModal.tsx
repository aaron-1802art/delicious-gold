import { useState } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, Smartphone, Truck, X } from 'lucide-react';
import type { CartItem, OrderRecord } from '../types/store';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  totalAmount: number;
  onOrderConfirmed: (order: OrderRecord) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  totalAmount,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'CARD'>('COD');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      phone.replace(/\D/g, '').length < 10 ||
      pincode.trim().length < 6 ||
      !address.trim()
    ) {
      setError('Enter your name, 10-digit mobile, 6-digit PIN code, and delivery address.');
      return;
    }
    setError('');
    const order: OrderRecord = {
      orderId: `DG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: name.trim(),
      phone: phone.trim(),
      city: city.trim() || 'India',
      paymentMethod,
      total: totalAmount,
      itemsCount: items.reduce((sum, i) => sum + i.quantity, 0),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setConfirmedOrder(order);
    onOrderConfirmed(order);
  };

  const handleCloseAll = () => {
    setConfirmedOrder(null);
    setError('');
    onClose();
  };

  return (
    <div
      onClick={handleCloseAll}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D110C]/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto border border-[#A3B18A]/30 bg-[#171E15] p-6 text-[#F4F1E8] shadow-2xl"
      >
        <button
          onClick={handleCloseAll}
          aria-label="Close checkout"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center border border-[#A3B18A]/30 bg-[#0D110C] text-[#F4F1E8] hover:border-[#D9A84E] cursor-pointer"
        >
          <X size={15} />
        </button>

        {confirmedOrder ? (
          <div className="py-4 text-center">
            <CheckCircle2 size={48} className="mx-auto mb-3 text-[#5F733E]" />
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#D9A84E] uppercase">
              ORDER CONFIRMED
            </div>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold uppercase">
              Thank You, {confirmedOrder.customerName}
            </h2>
            <p className="mt-2 mb-5 text-sm text-[#A3B18A]">
              Your harvest order is scheduled for hygienic cold-chain dispatch.
            </p>

            <div className="mb-6 space-y-2 border border-[#A3B18A]/20 bg-[#0D110C] p-4 text-left font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-[#A3B18A]">ORDER REF</span>
                <strong className="text-[#F4F1E8]">{confirmedOrder.orderId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3B18A]">PACKS</span>
                <strong className="text-[#F4F1E8]">{confirmedOrder.itemsCount}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3B18A]">PAYMENT</span>
                <strong className="text-[#F4F1E8]">{confirmedOrder.paymentMethod}</strong>
              </div>
              <div className="flex justify-between border-t border-[#A3B18A]/15 pt-2">
                <span className="text-[#A3B18A]">TOTAL</span>
                <strong className="text-[#D9A84E]">
                  ₹{confirmedOrder.total.toLocaleString('en-IN')}
                </strong>
              </div>
            </div>

            <button
              onClick={handleCloseAll}
              className="bg-[#D9A84E] px-7 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] cursor-pointer"
            >
              Return to Monograph
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.2em] text-[#D9A84E] uppercase">
                PAN-INDIA CHECKOUT
              </div>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold uppercase">
                Delivery &amp; Payment
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
              />
              <input
                type="tel"
                placeholder="10-Digit Mobile *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="email"
                placeholder="Email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
              />
              <input
                type="text"
                placeholder="PIN Code (6 digits) *"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
              />
            </div>

            <input
              type="text"
              placeholder="City & State"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
            />

            <textarea
              rows={2}
              placeholder="Full Street Address & Landmark *"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border border-[#A3B18A]/30 bg-[#0D110C] px-3.5 py-2.5 text-sm text-[#F4F1E8] placeholder:text-[#A3B18A]/60 focus:border-[#D9A84E] focus:outline-none"
            />

            <div>
              <div className="mb-2 font-mono text-[10.5px] tracking-[0.16em] text-[#A3B18A] uppercase">
                Payment Mode
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  { id: 'COD' as const, label: 'Cash on Delivery', icon: Truck },
                  { id: 'UPI' as const, label: 'UPI / GPay', icon: Smartphone },
                  { id: 'CARD' as const, label: 'Card', icon: CreditCard },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`flex flex-col items-center gap-1.5 border px-3 py-2.5 font-mono text-[11px] uppercase cursor-pointer ${
                        active
                          ? 'border-[#D9A84E] bg-[#D9A84E]/15 text-[#D9A84E]'
                          : 'border-[#A3B18A]/25 bg-[#0D110C] text-[#A3B18A]'
                      }`}
                    >
                      <Icon size={15} />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && <div className="text-xs font-semibold text-red-400">{error}</div>}

            <div className="flex items-center justify-between border-t border-[#A3B18A]/20 pt-4">
              <div>
                <div className="font-mono text-[10.5px] text-[#A3B18A] uppercase">Total</div>
                <div className="font-mono text-xl font-bold tabular-nums text-[#D9A84E]">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </div>
              </div>
              <button
                type="submit"
                className="bg-[#D9A84E] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D110C] hover:bg-[#e8bb66] cursor-pointer"
              >
                Place Order
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 font-mono text-[11px] text-[#A3B18A]">
              <ShieldCheck size={13} className="text-[#D9A84E]" /> FSSAI Hygiene · Sealed Dispatch
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
