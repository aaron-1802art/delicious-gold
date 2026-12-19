import { useState } from 'react';
import { Bell, Check, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductModalProps {
  product: Product | null;
  isInStock: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onNotifyMe: (product: Product) => void;
}

export function ProductModal({
  product,
  isInStock,
  onClose,
  onAddToCart,
  onNotifyMe,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 7, 5, 0.76)',
        backdropFilter: 'blur(6px)',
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
          backgroundColor: '#1a1410',
          color: '#f7f3eb',
          borderRadius: 20,
          border: '1px solid rgba(200, 162, 90, 0.35)',
          boxShadow: '0 32px 72px rgba(0, 0, 0, 0.65)',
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
            border: '1px solid rgba(200, 162, 90, 0.35)',
            backgroundColor: '#120e0b',
            color: '#f7f3eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={17} />
        </button>

        {/* Image Column */}
        <div
          className="product-modal-img-col"
          style={{ backgroundColor: '#120e0b', position: 'relative' }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: 14,
              padding: '5px 12px',
              borderRadius: 999,
              backgroundColor: 'rgba(18, 14, 11, 0.88)',
              border: '1px solid rgba(200, 162, 90, 0.45)',
              color: '#dfc07f',
              fontSize: 11.5,
              fontWeight: 600,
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
                padding: '4px 10px',
                borderRadius: 999,
                backgroundColor: 'rgba(200, 162, 90, 0.14)',
                border: '1px solid rgba(200, 162, 90, 0.4)',
                color: '#dfc07f',
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {product.badge}
            </span>
            {!isInStock && (
              <span style={{ fontSize: 11.5, color: '#f87171', fontWeight: 700 }}>
                Currently Sold Out
              </span>
            )}
          </div>

          <div>
            <h2 className="font-serif" style={{ margin: 0, fontSize: 32, lineHeight: 1.1 }}>
              {product.name}
            </h2>
            <p style={{ margin: '8px 0 0', fontSize: 13.5, lineHeight: 1.6, color: '#c4b7a7' }}>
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
                  color: '#e5dac8',
                }}
              >
                <Check size={14} color="#c8a25a" /> {h}
              </li>
            ))}
          </ul>

          {/* Nutrition Strip */}
          <div
            style={{
              backgroundColor: '#120e0b',
              border: '1px solid rgba(200, 162, 90, 0.2)',
              borderRadius: 12,
              padding: '10px 14px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
              fontSize: 12,
            }}
          >
            <div>
              <div style={{ color: '#9c8e7f', fontSize: 10 }}>ENERGY / 100G</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.energy}</div>
            </div>
            <div>
              <div style={{ color: '#9c8e7f', fontSize: 10 }}>FIBER</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.fiber}</div>
            </div>
            <div>
              <div style={{ color: '#9c8e7f', fontSize: 10 }}>POTASSIUM</div>
              <div style={{ fontWeight: 700 }}>{product.nutritionPer100g.potassium}</div>
            </div>
          </div>

          {/* Price + Quantity + CTA */}
          <div
            style={{
              marginTop: 'auto',
              paddingTop: 14,
              borderTop: '1px solid rgba(200, 162, 90, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: '#f7f3eb' }}>
                  ₹{(product.price * quantity).toLocaleString('en-IN')}
                </span>
                {product.compareAtPrice && (
                  <span
                    style={{
                      fontSize: 14,
                      color: '#9c8e7f',
                      textDecoration: 'line-through',
                    }}
                  >
                    ₹{(product.compareAtPrice * quantity).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <div style={{ fontSize: 11.5, color: '#9c8e7f' }}>{product.weight} Sealed Pack</div>
            </div>

            {isInStock ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1px solid rgba(200, 162, 90, 0.35)',
                    borderRadius: 999,
                    backgroundColor: '#120e0b',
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
                      backgroundColor: '#221a14',
                      color: '#f7f3eb',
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
                      backgroundColor: '#221a14',
                      color: '#f7f3eb',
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
                className="btn-outline-gold"
                onClick={() => {
                  onClose();
                  onNotifyMe(product);
                }}
              >
                <Bell size={15} color="#c8a25a" /> Notify Me
              </button>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: '#c8a25a',
            }}
          >
            <ShieldCheck size={14} /> Hygienically Packed · Pan-India Cash on Delivery
          </div>
        </div>
      </div>
    </div>
  );
}
