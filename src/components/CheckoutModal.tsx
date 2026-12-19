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
      setError('Please enter your name, 10-digit mobile number, 6-digit PIN code, and delivery address.');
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
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(18, 4, 9, 0.8)',
        backdropFilter: 'blur(6px)',
        zIndex: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 540,
          maxHeight: '92vh',
          overflowY: 'auto',
          background: 'linear-gradient(160deg, #541D2D 0%, #2B1018 100%)',
          color: '#FFF7EA',
          borderRadius: 22,
          border: '1px solid rgba(234, 185, 77, 0.42)',
          padding: 26,
          position: 'relative',
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.65)',
        }}
      >
        <button
          onClick={handleCloseAll}
          aria-label="Close checkout"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '1px solid rgba(234, 185, 77, 0.35)',
            backgroundColor: '#240B13',
            color: '#FFF7EA',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={16} />
        </button>

        {confirmedOrder ? (
          <div style={{ textAlign: 'center', padding: '18px 8px' }}>
            <CheckCircle2 size={52} color="#6EE7B7" style={{ marginBottom: 12 }} />
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.16em',
                color: '#EAB94D',
              }}
            >
              ORDER CONFIRMED
            </div>
            <h2 className="font-serif" style={{ margin: '6px 0 8px', fontSize: 34 }}>
              Thank You, {confirmedOrder.customerName}!
            </h2>
            <p style={{ margin: '0 0 20px', fontSize: 14, color: '#E6CBB2' }}>
              Your Delicious Gold dates are queued for hygienic sealed dispatch.
            </p>

            <div
              style={{
                backgroundColor: '#240B13',
                border: '1px solid rgba(234, 185, 77, 0.3)',
                borderRadius: 14,
                padding: 16,
                textAlign: 'left',
                display: 'grid',
                gap: 8,
                fontSize: 13.5,
                marginBottom: 22,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#E6CBB2' }}>Order ID</span>
                <strong>{confirmedOrder.orderId}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#E6CBB2' }}>Packs</span>
                <strong>{confirmedOrder.itemsCount}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#E6CBB2' }}>Payment</span>
                <strong>{confirmedOrder.paymentMethod}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#E6CBB2' }}>Total Payable</span>
                <strong style={{ color: '#EAB94D' }}>
                  ₹{confirmedOrder.total.toLocaleString('en-IN')}
                </strong>
              </div>
            </div>

            <button className="btn-gold" onClick={handleCloseAll}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: '#EAB94D',
                }}
              >
                PAN-INDIA EXPRESS CHECKOUT
              </div>
              <h2 className="font-serif" style={{ margin: '4px 0 0', fontSize: 30 }}>
                Delivery &amp; Payment
              </h2>
            </div>

            <div className="checkout-two-col">
              <input
                type="text"
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={jewelInputStyle}
              />
              <input
                type="tel"
                placeholder="10-Digit Mobile *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={jewelInputStyle}
              />
            </div>

            <div className="checkout-two-col">
              <input
                type="email"
                placeholder="Email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={jewelInputStyle}
              />
              <input
                type="text"
                placeholder="PIN Code (6 digits) *"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                style={jewelInputStyle}
              />
            </div>

            <input
              type="text"
              placeholder="City & State (e.g. Mumbai, Maharashtra)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={jewelInputStyle}
            />

            <textarea
              placeholder="House / Flat No., Building, Street, Landmark *"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{ ...jewelInputStyle, resize: 'vertical' }}
            />

            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#EAB94D', marginBottom: 8 }}>
                PAYMENT METHOD
              </div>
              <div className="checkout-pay-grid">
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
                      style={{
                        padding: '10px 8px',
                        borderRadius: 12,
                        border: `1.5px solid ${active ? '#EAB94D' : 'rgba(234, 185, 77, 0.25)'}`,
                        backgroundColor: active ? 'rgba(234, 185, 77, 0.2)' : '#240B13',
                        color: active ? '#FFF7EA' : '#E6CBB2',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 12,
                        fontWeight: active ? 700 : 500,
                        cursor: 'pointer',
                      }}
                    >
                      <Icon size={16} color={active ? '#EAB94D' : '#E6CBB2'} />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <div style={{ fontSize: 12.5, color: '#FCA5A5', fontWeight: 600 }}>{error}</div>
            )}

            <div
              style={{
                paddingTop: 12,
                borderTop: '1px solid rgba(234, 185, 77, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontSize: 11.5, color: '#E6CBB2' }}>Order Total</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#EAB94D' }}>
                  ₹{totalAmount.toLocaleString('en-IN')}
                </div>
              </div>
              <button type="submit" className="btn-gold" style={{ padding: '13px 24px' }}>
                Place Order
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                fontSize: 11.5,
                color: '#E6CBB2',
              }}
            >
              <ShieldCheck size={14} color="#1F7A5C" /> Hygienic Packaging · 24-Hr Dispatch
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const jewelInputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 13px',
  borderRadius: 10,
  border: '1px solid rgba(234, 185, 77, 0.34)',
  backgroundColor: '#240B13',
  fontSize: 13.5,
  color: '#FFF7EA',
  outline: 'none',
  fontFamily: 'inherit',
};
