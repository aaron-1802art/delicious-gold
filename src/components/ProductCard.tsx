import { useState } from 'react';
import { Check, Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, variantIndex: number) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  // Default to middle variant (usually 500g) when 3 options exist
  const defaultIdx = product.variants.length >= 2 ? 1 : 0;
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = product.variants[selectedIdx] ?? product.variants[0];
  const discountPct = Math.round(
    ((activeVariant.mrp - activeVariant.price) / activeVariant.mrp) * 100
  );

  const handleAdd = () => {
    onAddToCart(product, selectedIdx);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid var(--border-warm)',
        borderRadius: 18,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 180ms ease, box-shadow 180ms ease',
        boxShadow: '0 8px 24px rgba(31, 21, 16, 0.04)',
      }}
    >
      {/* Visual Area */}
      <div
        style={{
          position: 'relative',
          aspectRatio: '4 / 3.1',
          background: product.accentGradient,
          overflow: 'hidden',
          cursor: 'pointer',
        }}
        onClick={() => onQuickView(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 350ms ease',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(22,14,10,0.45) 100%)',
          }}
        />

        {/* Badges */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            display: 'flex',
            gap: 6,
            flexWrap: 'wrap',
          }}
        >
          {product.badge && (
            <span
              style={{
                padding: '4px 10px',
                borderRadius: 999,
                backgroundColor: '#1f1510',
                color: '#e5bd67',
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.06em',
              }}
            >
              {product.badge.toUpperCase()}
            </span>
          )}
          {discountPct > 0 && (
            <span
              style={{
                padding: '4px 9px',
                borderRadius: 999,
                backgroundColor: '#27533b',
                color: '#ffffff',
                fontSize: 10.5,
                fontWeight: 700,
              }}
            >
              {discountPct}% OFF
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Buttons */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onToggleWishlist(product.id)}
            title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              color: isWishlisted ? '#9e2a2b' : '#1f1510',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
            }}
          >
            <Heart size={16} fill={isWishlisted ? '#9e2a2b' : 'none'} />
          </button>
          <button
            onClick={() => onQuickView(product)}
            title="Quick View Details"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              color: '#1f1510',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
            }}
          >
            <Eye size={16} />
          </button>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 10,
            left: 12,
            fontSize: 11,
            color: '#f5ebd6',
            fontWeight: 600,
          }}
        >
          Origin: {product.origin}
        </div>
      </div>

      {/* Product Body */}
      <div
        style={{
          padding: '16px 18px 18px',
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
              letterSpacing: '0.1em',
              fontWeight: 700,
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
              fontSize: 12,
              fontWeight: 700,
              color: '#1f1510',
            }}
          >
            <Star size={13} fill="#d4a64a" color="#d4a64a" />
            {product.rating.toFixed(1)}
            <span style={{ color: '#8a7a6e', fontWeight: 500 }}>({product.reviewCount})</span>
          </span>
        </div>

        <div>
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 23,
              fontWeight: 700,
              lineHeight: 1.15,
              color: '#1f1510',
              cursor: 'pointer',
            }}
          >
            {product.name}
          </h3>
          <p
            style={{
              margin: '5px 0 0',
              fontSize: 12.5,
              lineHeight: 1.45,
              color: '#64554a',
            }}
          >
            {product.subtitle}
          </p>
        </div>

        {/* Weight / Pack Size Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
          {product.variants.map((v, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={v.label}
                onClick={() => setSelectedIdx(idx)}
                style={{
                  padding: '5px 10px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: active ? 700 : 500,
                  border: `1px solid ${active ? '#b8862d' : 'var(--border-warm)'}`,
                  backgroundColor: active ? '#f5ebd6' : '#faf7f2',
                  color: active ? '#7c5514' : '#5a4c42',
                  cursor: 'pointer',
                }}
              >
                {v.label}
              </button>
            );
          })}
        </div>

        {/* Price + Add to Cart */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 12,
            borderTop: '1px solid #f0e8da',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#1f1510', lineHeight: 1.1 }}>
              ₹{activeVariant.price.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: 11.5, color: '#8a7a6e', textDecoration: 'line-through' }}>
              MRP ₹{activeVariant.mrp.toLocaleString('en-IN')}
            </div>
          </div>

          <button
            onClick={handleAdd}
            className="btn-gold"
            style={{
              padding: '10px 16px',
              fontSize: 13,
              background: justAdded
                ? 'linear-gradient(135deg, #27533b 0%, #1d402d 100%)'
                : undefined,
            }}
          >
            {justAdded ? (
              <>
                <Check size={15} /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={15} /> Add to Bag
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
