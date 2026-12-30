const fs = require('fs');
const css = `
/* ========== Mobile cart bar ========== */
.mobile-cart-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 150;
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
  background: rgba(20, 17, 16, 0.94);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-top: 1px solid var(--line);
  transform: translateY(110%);
  transition: transform 220ms ease;
}
.mobile-cart-bar.is-visible {
  transform: translateY(0);
}
.mobile-cart-bar-btn {
  width: 100%;
  min-height: 52px;
  background: var(--green);
  color: #fff;
  border: none;
  border-radius: 14px;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font: inherit;
  font-weight: 700;
  box-shadow: 0 6px 18px rgba(47, 168, 110, 0.25);
}
.mobile-cart-bar-btn:hover { background: var(--green-hover); }
.mobile-cart-bar-left {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.mobile-cart-bar-count {
  min-width: 24px;
  height: 24px;
  padding: 0 6px;
  background: rgba(255,255,255,0.2);
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  line-height: 24px;
  text-align: center;
}
.mobile-cart-bar-label { font-size: 15px; }
.mobile-cart-bar-total {
  font-size: 17px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

/* ========== Toast ========== */
.toast-container {
  position: fixed;
  top: 14px;
  left: 50%;
  transform: translateX(-50%);
  width: min(calc(100% - 32px), 420px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 1200;
  pointer-events: none;
}
.toast {
  background: #2A2523;
  color: var(--text);
  padding: 14px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  box-shadow: 0 10px 28px rgba(0,0,0,0.35);
  pointer-events: auto;
  border: 1px solid #3D3633;
  border-left: 4px solid var(--accent);
  animation: toastIn 200ms ease, toastOut 200ms ease 2.6s forwards;
}
.toast.toast-success { border-left-color: #5ACA8F; }
.toast.toast-error { border-left-color: #F07167; }
@keyframes toastIn {
  from { transform: translateY(-10px) scale(0.96); opacity: 0; }
  to { transform: translateY(0) scale(1); opacity: 1; }
}
@keyframes toastOut {
  from { transform: translateY(0) scale(1); opacity: 1; }
  to { transform: translateY(-10px) scale(0.96); opacity: 0; }
}

/* ========== Responsive ========== */
@media (min-width: 640px) {
  .container { width: min(100% - 48px, 1180px); }
  .cart-trigger-text { display: inline; }
  .quick-hero { padding: 36px 0 18px; }
  .quick-hero-inner {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 28px;
  }
  .quick-hero-pills {
    max-width: 340px;
    justify-content: flex-end;
  }
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  .product-card {
    flex-direction: column;
    min-height: auto;
  }
  .product-media {
    width: 100%;
    min-width: 0;
    aspect-ratio: 4 / 3;
  }
  .product-body { padding: 16px; }
  .product-desc { -webkit-line-clamp: 2; min-height: 42px; }
  .footer-inner {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }
  .delivery-options { grid-template-columns: 1fr 1fr; }
  .cart-body { max-height: 28vh; }
}

@media (min-width: 980px) {
  body { padding-bottom: 0; }
  .mobile-cart-bar { display: none !important; }
  .catalog-top {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .catalog { padding-bottom: 56px; }
}

@media (min-width: 1180px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 420px) {
  .brand-name { font-size: 18px; }
  .brand-sub { font-size: 10px; }
  .brand-mark { width: 38px; height: 38px; }
  .product-media { width: 108px; min-width: 108px; }
  .product-name { font-size: 16px; }
  .product-price { font-size: 18px; }
  .add-btn { padding: 8px 12px; }
  .cart-panel { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`;
fs.appendFileSync('C:/Users/admin/Desktop/Proyecto-Compras/styles.css', css, 'utf8');
console.log('ok');
