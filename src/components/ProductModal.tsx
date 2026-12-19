import { useState } from 'react';
import { Bell, Check, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import type { PillTone, Product } from '../types/store';

interface ProductModalProps {
  product: Product | null;
  isInStock: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onNotifyMe: (product: Product) => void;
}

const PILL_STYLES: Record<PillTone, { bg: string; color: string }> = {
  emerald: { bg: '#1F7A5C', color: '#FFF7EA' },
  gold: { bg: '#EAB94D', color: '#240B13' },
  crimson: { bg: '#D62839', color: '#FFF7EA' },
};

export function ProductModal({
  product,
  isInStock,
  onClose,
  onAddToCart,
  onNotifyMe,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;
  const pill = PILL_STYLES[product.pillTone];

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(18, 4, 9, 0.78)',
        backdropFilter: 'blur(7px)',
        zIndex: 65,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="product-modal-grid"
        style={{
          width: '100%',
          maxWidth: 840,
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'linear-gradient(160deg, #541D2D 0%, #2B1018 100%)',
          color: '#FFF7EA',
          borderRadius: 22,
          border: '1px solid rgba(234, 185, 77, 0.42)',
          boxShadow: '0 32px 72px rgba(10, 2, 5, 0.72)',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close quick view"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            zIndex: 5,
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: '1px solid rgba(234, 185, 77, 0.4)',
            backgroundColor: '#240B13',
            color: '#FFF7EA',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={17} />
        </button>

        {/* Image Column with Warm Radial Amber Spotlight */}
        <div
          className="product-modal-img-col"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(245, 158, 11, 0.36) 0%, rgba(43, 16, 24, 0.94) 80%)',
            padding: 18,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 14,
              border: '1px solid rgba(234, 185, 77, 0.3)',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 28,
              left: 28,
              padding: '5px 12px',
              borderRadius: 999,
              backgroundColor: 'rgba(36, 11, 19, 0.9)',
              border: '1px solid rgba(234, 185, 77, 0.48)',
              color: '#EAB94D',
              fontSize: 11.5,
              fontWeight: 700,
            }}
          >
            {product.origin} · {product.weight}
          </div>
        </div>

        {/* Details Column */}
        <div style={{ padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                padding: '4px 11px',
                borderRadius: 999,
                backgroundColor: pill.bg,
                color: pill.color,
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
              }}
            >
              {product.pillText}
            </span>
            {!isInStock && (
              <span style={{ fontSize: 11.5, color: '#FCA5A5', fontWeight: 700 }}>
                Currently Sold Out
              </span>
            )}
          </div>

          <div>
            <h2 className="font-serif" style={{ margin: 0, fontSize: 32, lineHeight: 1.1 }}>
              {product.name}
            </h2>
            <p style={{ margin: '8px 0 0', fontSize: 13.5, lineHeight: 1.6, color: '#E6CBB2' }}>
              {product.description}
            </p>
          </div>

          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 6 }}>
            {product.highlights.map((h) => (
              <li
                key={h}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 13,
                  color: '#FFF7EA',
                }}
              >
                <Check size={14} color="#EAB94D" /> {h}
              </li>
            ))}
          </ul>

          <div
            style={{
              backgroundColor: '#240B13',
              border: '1px solid rgba(234, 185, 77, 0.24)',
              borderRadius: 12,
              padding: '10px 14px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
              fontSize: 12,
            }}
          >
            <div>
              <div style={{ color: '#E6CBB2', fontSize: 10 }}>ENERGY / 100G</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.energy}</div>
            </div>
            <div>
              <div style={{ color: '#E6CBB2', fontSize: 10 }}>FIBER</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.fiber}</div>
            </div>
            <div>
              <div style={{ color: '#E6CBB2', fontSize: 10 }}>POTASSIUM</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.potassium}</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 'auto',
              paddingTop: 14,
              borderTop: '1px solid rgba(234, 185, 77, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: '#EAB94D' }}>
                  ₹{(product.price * quantity).toLocaleString('en-IN')}
                </span>
                {product.compareAtPrice && (
                  <span
                    style={{
                      fontSize: 14,
                      color: '#E6CBB2',
                      opacity: 0.72,
                      textDecoration: 'line-through',
                    }}
                  >
                    ₹{(product.compareAtPrice * quantity).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <div style={{ fontSize: 11.5, color: '#E6CBB2' }}>{product.weight} Sealed Pack</div>
            </div>

            {isInStock ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1px solid rgba(234, 185, 77, 0.4)',
                    borderRadius: 999,
                    backgroundColor: '#240B13',
                    padding: '4px 6px',
                    gap: 10,
                  }}
                >
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: '#3B1420',
                      color: '#FFF7EA',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Minus size={13} />
                  </button>
                  <span style={{ fontWeight: 700, minWidth: 16, textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: '#3B1420',
                      color: '#FFF7EA',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <button
                  className="btn-gold"
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                >
                  Add to Cart
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onNotifyMe(product);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: '1px solid rgba(214, 40, 57, 0.75)',
                  background: 'linear-gradient(135deg, #D62839 0%, #9E1B28 100%)',
                  color: '#FFF7EA',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <Bell size={15} /> Notify Me
              </button>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: '#E6CBB2',
            }}
          >
            <ShieldCheck size={14} color="#1F7A5C" /> Hygienically Packed · Pan-India Cash on
            Delivery
          </div>
        </div>
      </div>
    </div>
  );
}
