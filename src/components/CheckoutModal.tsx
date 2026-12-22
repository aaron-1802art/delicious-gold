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
      setError('Enter your name, 10-digit mobile number, 6-digit PIN code, and delivery address.');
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1915]/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#EFE8DC] bg-[#F8F9FA] p-6 text-[#1F2021] shadow-2xl"
      >
        <button
          onClick={handleCloseAll}
          aria-label="Close checkout"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#EFE8DC] bg-white text-[#1F2021] hover:border-[#6AAF50] cursor-pointer"
        >
          <X size={16} />
        </button>

        {confirmedOrder ? (
          <div className="py-4 text-center">
            <CheckCircle2 size={50} className="mx-auto mb-3 text-[#6AAF50]" />
            <div className="text-xs font-bold tracking-[0.14em] text-[#6AAF50] uppercase">
              ORDER CONFIRMED
            </div>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold">
              Thank You, {confirmedOrder.customerName}!
            </h2>
            <p className="mt-2 mb-5 text-sm text-[#5C5146]">
              Your Delicious Gold order is queued for hygienic sealed dispatch.
            </p>

            <div className="mb-6 space-y-2 rounded-xl border border-[#E6DDD0] bg-white p-4 text-left text-sm">
              <div className="flex justify-between">
                <span className="text-[#5C5146]">Order Reference</span>
                <strong>{confirmedOrder.orderId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5C5146]">Packs</span>
                <strong>{confirmedOrder.itemsCount}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5C5146]">Payment</span>
                <strong>{confirmedOrder.paymentMethod}</strong>
              </div>
              <div className="flex justify-between border-t border-[#F0E8DA] pt-2">
                <span className="text-[#5C5146]">Total Payable</span>
                <strong className="text-[#0E3B2E] tabular-price">
                  ₹{confirmedOrder.total.toLocaleString('en-IN')}
                </strong>
              </div>
            </div>

            <button
              onClick={handleCloseAll}
              className="rounded-full bg-[#6AAF50] px-7 py-3 text-sm font-bold text-white hover:bg-[#3F730A] cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <div className="text-xs font-bold tracking-[0.14em] text-[#6AAF50] uppercase">
                PAN-INDIA EXPRESS CHECKOUT
              </div>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold">
                Delivery &amp; Payment
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
              />
              <input
                type="tel"
                placeholder="10-Digit Mobile *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="email"
                placeholder="Email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
              />
              <input
                type="text"
                placeholder="PIN Code (6 digits) *"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
              />
            </div>

            <input
              type="text"
              placeholder="City & State"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
            />

            <textarea
              rows={2}
              placeholder="Full Street Address & Landmark *"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-xl border border-[#D8CCB9] bg-white px-3.5 py-2.5 text-sm text-[#1E1915] focus:border-[#0E3B2E] focus:outline-none"
            />

            <div>
              <div className="mb-2 text-xs font-bold tracking-wider text-[#5C5146] uppercase">
                Payment Mode
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  { id: 'COD' as const, label: 'Cash on Delivery', icon: Truck },
                  { id: 'UPI' as const, label: 'UPI / GPay', icon: Smartphone },
                  { id: 'CARD' as const, label: 'Debit / Credit', icon: CreditCard },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold cursor-pointer ${
                        active
                          ? 'border-[#6AAF50] bg-[#6AAF50] text-white'
                          : 'border-[#EFE8DC] bg-white text-[#1F2021]'
                      }`}
                    >
                      <Icon size={15} />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && <div className="text-xs font-semibold text-[#A83232]">{error}</div>}

            <div className="flex items-center justify-between border-t border-[#EFE8DC] pt-4">
              <div>
                <div className="text-xs text-[#7A7A7A]">Total Payable</div>
                <div className="text-xl font-extrabold text-[#3F730A] tabular-price">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </div>
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#6AAF50] px-6 py-3 text-sm font-bold text-white hover:bg-[#3F730A] cursor-pointer"
              >
                Place Order
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-xs text-[#3F730A]">
              <ShieldCheck size={14} /> FSSAI Hygiene · 24-Hr Dispatch
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
