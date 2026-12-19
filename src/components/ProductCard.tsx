import { useState } from 'react';
import { Bell, Check, Eye, RefreshCw, ShoppingBag, Sparkles } from 'lucide-react';
import type { PillTone, Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  isInStock: boolean;
  onToggleStock?: () => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNotifyMe: (product: Product) => void;
}

const PILL_STYLES: Record<PillTone, { bg: string; color: string }> = {
  emerald: { bg: '#1F7A5C', color: '#FFF7EA' },
  gold: { bg: '#EAB94D', color: '#240B13' },
  crimson: { bg: '#D62839', color: '#FFF7EA' },
};

export function ProductCard({
  product,
  isInStock,
  onToggleStock,
  onQuickView,
  onAddToCart,
  onNotifyMe,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const pillStyle = PILL_STYLES[product.pillTone];

  const handleAction = () => {
    if (!isInStock) {
      onNotifyMe(product);
      return;
    }
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="jewel-card">
      {/* Product Photo with Warm Radial Saffron/Amber Spotlight */}
      <div
        onClick={() => onQuickView(product)}
        style={{
          position: 'relative',
          aspectRatio: '4 / 3.35',
          padding: 16,
          background:
            'radial-gradient(circle at 50% 48%, rgba(245, 158, 11, 0.38) 0%, rgba(234, 185, 77, 0.14) 38%, rgba(43, 16, 24, 0.96) 78%)',
          cursor: 'pointer',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Framed Spotlight Image */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 14,
            overflow: 'hidden',
            border: '1px solid rgba(234, 185, 77, 0.28)',
            boxShadow: '0 14px 32px rgba(15, 4, 8, 0.55)',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="jewel-card-img"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: !isInStock ? 'saturate(0.76) brightness(0.86)' : 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.08) 0%, rgba(36, 11, 19, 0.55) 100%)',
            }}
          />
        </div>

        {/* Top-Left Accent Pill & Top-Right Weight Pill */}
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            right: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              padding: '5px 12px',
              borderRadius: 999,
              backgroundColor: pillStyle.bg,
              color: pillStyle.color,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.35)',
            }}
          >
            {product.pillText}
          </span>

          <span
            style={{
              padding: '5px 11px',
              borderRadius: 999,
              backgroundColor: 'rgba(36, 11, 19, 0.88)',
              border: '1px solid rgba(234, 185, 77, 0.55)',
              color: '#FFF7EA',
              fontSize: 11.5,
              fontWeight: 700,
            }}
          >
            {product.weight}
          </span>
        </div>

        {/* Inner-Date Reveal Overlay on Hover */}
        <div
          className="jewel-card-reveal"
          style={{
            position: 'absolute',
            bottom: 24,
            left: 24,
            right: 24,
            padding: '7px 12px',
            borderRadius: 10,
            backgroundColor: 'rgba(36, 11, 19, 0.9)',
            border: '1px solid rgba(234, 185, 77, 0.38)',
            color: '#FFF7EA',
            fontSize: 11.5,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            pointerEvents: 'none',
          }}
        >
          <Sparkles size={12} color="#EAB94D" style={{ flexShrink: 0 }} />
          <span>{product.revealNote}</span>
        </div>
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: '6px 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span
            style={{
              fontSize: 10.5,
              color: '#EAB94D',
              letterSpacing: '0.12em',
              fontWeight: 700,
              textTransform: 'uppercase',
            }}
          >
            {product.origin}
          </span>

          <button
            onClick={() => onQuickView(product)}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: '#E6CBB2',
              fontSize: 12,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              cursor: 'pointer',
            }}
          >
            <Eye size={13} color="#EAB94D" /> Quick View
          </button>
        </div>

        <div>
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 27,
              lineHeight: 1.12,
              fontWeight: 700,
              color: '#FFF7EA',
              cursor: 'pointer',
            }}
          >
            {product.name}
          </h3>
          <p
            style={{
              margin: '5px 0 0',
              fontSize: 13.5,
              lineHeight: 1.45,
              color: '#E6CBB2',
            }}
          >
            {product.subtitle}
          </p>
        </div>

        {/* Toggleable Stock Pill for Combo Pack */}
        {product.toggleableStock && onToggleStock && (
          <button
            type="button"
            onClick={onToggleStock}
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 11px',
              borderRadius: 999,
              border: `1px solid ${isInStock ? 'rgba(31, 122, 92, 0.7)' : 'rgba(214, 40, 57, 0.7)'}`,
              backgroundColor: isInStock
                ? 'rgba(31, 122, 92, 0.28)'
                : 'rgba(214, 40, 57, 0.25)',
              color: '#FFF7EA',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={11} />
            {isInStock ? 'In Stock (Toggle)' : 'Sold Out (Toggle)'}
          </button>
        )}

        {/* Pricing + Gold CTA */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 14,
            borderTop: '1px solid rgba(234, 185, 77, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 23, fontWeight: 800, color: '#EAB94D' }}>
                ₹{product.price.toLocaleString('en-IN')}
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
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <div style={{ fontSize: 11, color: '#E6CBB2', opacity: 0.85 }}>
              {isInStock ? 'In stock · Ships in 24h' : 'Restocking soon'}
            </div>
          </div>

          {isInStock ? (
            <button
              onClick={handleAction}
              className="btn-gold"
              style={{
                padding: '11px 18px',
                background: justAdded
                  ? 'linear-gradient(135deg, #1F7A5C 0%, #165943 100%)'
                  : undefined,
                color: justAdded ? '#FFF7EA' : undefined,
              }}
            >
              {justAdded ? (
                <>
                  <Check size={15} /> Added
                </>
              ) : (
                <>
                  <ShoppingBag size={15} /> Add to Cart
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleAction}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '10px 17px',
                borderRadius: 999,
                border: '1px solid rgba(214, 40, 57, 0.75)',
                background: 'linear-gradient(135deg, #D62839 0%, #9E1B28 100%)',
                color: '#FFF7EA',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Bell size={14} /> Notify Me
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
