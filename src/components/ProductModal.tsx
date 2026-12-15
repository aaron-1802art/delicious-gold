import { useState } from 'react';
import { Check, Heart, Minus, Plus, ShieldCheck, Star, X } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variantIndex: number, qty: number) => void;
}

export function ProductModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductModalProps) {
  const [selectedIdx, setSelectedIdx] = useState(
    product && product.variants.length >= 2 ? 1 : 0
  );
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const safeIdx = Math.min(selectedIdx, product.variants.length - 1);
  const variant = product.variants[safeIdx];

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(20, 13, 9, 0.65)',
        backdropFilter: 'blur(6px)',
        zIndex: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 880,
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: '#faf7f2',
          borderRadius: 22,
          border: '1px solid var(--border-warm)',
          boxShadow: '0 32px 72px rgba(20, 12, 8, 0.35)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close product modal"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            zIndex: 5,
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: '1px solid var(--border-warm)',
            backgroundColor: '#ffffff',
            color: '#1f1510',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {/* Image Column */}
        <div
          style={{
            background: product.accentGradient,
            minHeight: 320,
            position: 'relative',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 16,
              left: 16,
              padding: '6px 12px',
              borderRadius: 999,
              backgroundColor: 'rgba(31, 21, 16, 0.84)',
              color: '#f5ebd6',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            Harvest Origin: {product.origin}
          </div>
        </div>

        {/* Details Column */}
        <div style={{ padding: '28px 26px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#9f701f',
                textTransform: 'uppercase',
              }}
            >
              {product.category}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              <Star size={14} fill="#d4a64a" color="#d4a64a" /> {product.rating.toFixed(1)} (
              {product.reviewCount} reviews)
            </span>
          </div>

          <div>
            <h2
              className="font-serif"
              style={{ margin: 0, fontSize: 32, lineHeight: 1.1, color: '#1f1510' }}
            >
              {product.name}
            </h2>
            <p style={{ margin: '8px 0 0', fontSize: 14, lineHeight: 1.6, color: '#5a4c42' }}>
              {product.description}
            </p>
          </div>

          {/* Highlights */}
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 6 }}>
            {product.highlights.map((h) => (
              <li
                key={h}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 13,
                  color: '#3e322a',
                }}
              >
                <Check size={15} color="#27533b" /> {h}
              </li>
            ))}
          </ul>

          {/* Nutrition Box */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-warm)',
              borderRadius: 12,
              padding: '10px 14px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
              fontSize: 12,
            }}
          >
            <div>
              <div style={{ color: '#8a7a6e', fontSize: 10.5 }}>ENERGY / 100G</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.energy}</div>
            </div>
            <div>
              <div style={{ color: '#8a7a6e', fontSize: 10.5 }}>DIETARY FIBER</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.fiber}</div>
            </div>
            <div>
              <div style={{ color: '#8a7a6e', fontSize: 10.5 }}>POTASSIUM</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.potassium}</div>
            </div>
          </div>

          {/* Variant Picker */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#5a4c42', marginBottom: 8 }}>
              SELECT PACK SIZE
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {product.variants.map((v, idx) => {
                const active = idx === safeIdx;
                return (
                  <button
                    key={v.label}
                    onClick={() => setSelectedIdx(idx)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 10,
                      border: `1.5px solid ${active ? '#b8862d' : 'var(--border-warm)'}`,
                      backgroundColor: active ? '#f5ebd6' : '#ffffff',
                      color: active ? '#7c5514' : '#1f1510',
                      fontSize: 13,
                      fontWeight: active ? 700 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    {v.label} — ₹{v.price.toLocaleString('en-IN')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add Action */}
          <div
            style={{
              marginTop: 'auto',
              paddingTop: 12,
              borderTop: '1px solid var(--border-warm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1px solid var(--border-warm)',
                  borderRadius: 999,
                  backgroundColor: '#ffffff',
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
                    backgroundColor: '#f2ebe0',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontWeight: 700, minWidth: 18, textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: '#f2ebe0',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Plus size={14} />
                </button>
              </div>

              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#1f1510' }}>
                  ₹{(variant.price * quantity).toLocaleString('en-IN')}
                </div>
                <div style={{ fontSize: 11.5, color: '#8a7a6e', textDecoration: 'line-through' }}>
                  MRP ₹{(variant.mrp * quantity).toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                onClick={() => onToggleWishlist(product.id)}
                className="btn-outline"
                style={{ padding: '11px 14px' }}
              >
                <Heart
                  size={16}
                  color={isWishlisted ? '#9e2a2b' : '#1f1510'}
                  fill={isWishlisted ? '#9e2a2b' : 'none'}
                />
              </button>
              <button
                className="btn-gold"
                onClick={() => {
                  onAddToCart(product, safeIdx, quantity);
                  onClose();
                }}
              >
                Add to Bag
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: '#27533b',
              fontWeight: 600,
            }}
          >
            <ShieldCheck size={15} /> Cash on Delivery &amp; 7-Day Freshness Replacement Guarantee
          </div>
        </div>
      </div>
    </div>
  );
}
