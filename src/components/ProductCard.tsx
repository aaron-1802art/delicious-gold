import { useState } from 'react';
import { Bell, Check, Eye, RefreshCw, ShoppingBag } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  isInStock: boolean;
  onToggleStock?: () => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNotifyMe: (product: Product) => void;
}

export function ProductCard({
  product,
  isInStock,
  onToggleStock,
  onQuickView,
  onAddToCart,
  onNotifyMe,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const handleAdd = () => {
    if (!isInStock) {
      onNotifyMe(product);
      return;
    }
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article
      className="product-card"
      style={{
        backgroundColor: '#1a1410',
        border: '1px solid rgba(200, 162, 90, 0.24)',
        borderRadius: 20,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Large Tactile Product Image with Hover Zoom */}
      <div
        onClick={() => onQuickView(product)}
        style={{
          position: 'relative',
          aspectRatio: '4 / 3.25',
          overflow: 'hidden',
          backgroundColor: '#120e0b',
          cursor: 'pointer',
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-card-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            filter: !isInStock ? 'saturate(0.75) brightness(0.88)' : 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(18,14,11,0.08) 45%, rgba(18,14,11,0.72) 100%)',
          }}
        />

        {/* Top-Left Badge & Top-Right Weight Pill */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            right: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <span
            style={{
              padding: '5px 12px',
              borderRadius: 999,
              backgroundColor: 'rgba(18, 14, 11, 0.88)',
              border: '1px solid rgba(200, 162, 90, 0.5)',
              color: '#dfc07f',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {product.badge}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {discountPct > 0 && (
              <span
                style={{
                  padding: '5px 9px',
                  borderRadius: 999,
                  backgroundColor: '#2f5e42',
                  color: '#ffffff',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {discountPct}% OFF
              </span>
            )}
            <span
              style={{
                padding: '5px 11px',
                borderRadius: 999,
                backgroundColor: '#f7f3eb',
                color: '#120e0b',
                fontSize: 11.5,
                fontWeight: 800,
              }}
            >
              {product.weight}
            </span>
          </div>
        </div>

        {/* Sold Out Stamp when toggled out of stock */}
        {!isInStock && (
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: 14,
              padding: '4px 11px',
              borderRadius: 999,
              backgroundColor: 'rgba(140, 40, 36, 0.92)',
              color: '#fdf2f2',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            SOLD OUT · NEXT BATCH SOON
          </div>
        )}

        {/* Quick View Pill */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          aria-label={`Quick view ${product.name}`}
          style={{
            position: 'absolute',
            bottom: 12,
            right: 12,
            padding: '6px 11px',
            borderRadius: 999,
            border: '1px solid rgba(247, 243, 235, 0.35)',
            backgroundColor: 'rgba(18, 14, 11, 0.8)',
            color: '#f7f3eb',
            fontSize: 11.5,
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            cursor: 'pointer',
          }}
        >
          <Eye size={13} color="#c8a25a" /> Quick View
        </button>
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: '20px 20px 22px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              color: '#c8a25a',
              letterSpacing: '0.12em',
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: 4,
            }}
          >
            {product.origin}
          </div>
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 27,
              lineHeight: 1.12,
              fontWeight: 700,
              color: '#f7f3eb',
              cursor: 'pointer',
            }}
          >
            {product.name}
          </h3>
          <p
            style={{
              margin: '6px 0 0',
              fontSize: 13.5,
              lineHeight: 1.5,
              color: '#b6a898',
            }}
          >
            {product.subtitle}
          </p>
        </div>

        {/* Optional Stock-State Toggle for Combo Showcase */}
        {product.toggleableStock && onToggleStock && (
          <button
            type="button"
            onClick={onToggleStock}
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 10px',
              borderRadius: 999,
              border: '1px dashed rgba(200, 162, 90, 0.45)',
              backgroundColor: 'rgba(200, 162, 90, 0.08)',
              color: '#dfc07f',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={11} />
            State: {isInStock ? 'In Stock' : 'Sold Out'} (click to toggle)
          </button>
        )}

        {/* Pricing + Action CTA */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 14,
            borderTop: '1px solid rgba(200, 162, 90, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 23, fontWeight: 800, color: '#f7f3eb' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.compareAtPrice && (
                <span
                  style={{
                    fontSize: 14,
                    color: '#9c8e7f',
                    textDecoration: 'line-through',
                  }}
                >
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <div style={{ fontSize: 11, color: '#9c8e7f' }}>Incl. taxes · Sealed pack</div>
          </div>

          {isInStock ? (
            <button
              onClick={handleAdd}
              className="btn-gold"
              style={{
                padding: '11px 18px',
                background: justAdded
                  ? 'linear-gradient(135deg, #3c7854 0%, #27533b 100%)'
                  : undefined,
                color: justAdded ? '#ffffff' : undefined,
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
              onClick={handleAdd}
              className="btn-outline-gold"
              style={{ padding: '10px 18px' }}
            >
              <Bell size={15} color="#c8a25a" /> Notify Me
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
