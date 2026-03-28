import React, { useState, useEffect, useRef } from 'react';
import './index.css';

/* ─── SVG Icons ─────────────────────────────────────────── */
const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const TruckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3"/>
  </svg>
);

const TagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
  </svg>
);

const GPay = () => (
  <svg viewBox="0 0 48 48" width="30" height="30">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);

/* ─── Header ─────────────────────────────────────────────── */
function Header({ theme, toggleTheme, isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Products', href: '#products' },
    { label: 'Deals', href: '#deals' },
    { label: 'Support', href: '#support' },
    { label: 'About', href: '#about' },
  ];

  return (
    <>
      <header className={isScrolled ? 'scrolled' : ''}>
        <div className="container">
          <div className="header-inner">
            <a href="/" className="logo">
              <span className="gradient-text">CYBER</span>STORE
            </a>

            {/* Desktop Links */}
            <ul className="nav-links">
              {navLinks.map(l => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>

            <div className="nav-actions">
              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>

              <button className="btn btn-primary" style={{ display: 'none', padding: '0.55rem 1.25rem', fontSize: '0.875rem', borderRadius: '10px' }}
                id="cart-desktop">
                🛒 Cart (0)
              </button>

              {/* Hamburger */}
              <button
                className={`hamburger ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(l => (
          <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
        ))}
        <button className="btn btn-primary" style={{ borderRadius: '12px', padding: '0.85rem' }}>
          🛒 Cart (0)
        </button>
      </nav>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="hero container">
      <div className="hero-content" data-animate>
        <div className="hero-badge">
          <ShieldIcon /> India's #1 Electronics Store
        </div>
        <h1>
          The <span className="gradient-text">Future</span> of<br />
          Personal Tech
        </h1>
        <p>
          Shop curated, high-performance electronic gear for the digital-first generation.
          Fast delivery across India. Zero compromises.
        </p>
        <div className="hero-cta">
          <a href="#products" className="btn btn-primary">
            Shop Now <ArrowIcon />
          </a>
          <button className="btn btn-outline">
            Watch Demo
          </button>
        </div>
      </div>

      <div className="hero-image" data-animate>
        <img src="/products/headphones.png" alt="Nova Pro ANC Headset" />
      </div>
    </section>
  );
}

/* ─── Trust Strip ────────────────────────────────────────── */
function TrustStrip() {
  const items = [
    { Icon: TruckIcon, text: 'Free Delivery above ₹999' },
    { Icon: RefreshIcon, text: '30-Day Easy Returns' },
    { Icon: ShieldIcon, text: '2-Year Warranty' },
    { Icon: TagIcon, text: 'Best Price Guarantee' },
    { Icon: CheckIcon, text: 'BIS Certified Products' },
  ];
  return (
    <div className="trust-strip">
      <div className="container">
        <div className="trust-strip-inner">
          {items.map(({ Icon, text }) => (
            <div className="trust-item" key={text}>
              <Icon className="trust-icon" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Product Card ───────────────────────────────────────── */
function ProductCard({ product, onBuy }) {
  return (
    <div className="product-card" data-animate>
      <div className="product-img-wrapper">
        <img src={product.img} alt={product.name} loading="lazy" />
      </div>
      <div className="product-info">
        <span className="product-badge">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.desc}</p>
        <div className="product-footer">
          <div className="product-price">
            <span>₹</span>{product.price.toLocaleString('en-IN')}
          </div>
          <button
            className="btn btn-primary btn-buy"
            onClick={() => onBuy(product)}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Payment Modal ──────────────────────────────────────── */
function PaymentModal({ product, isOpen, onClose }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div className="modal-content" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>

        <div className="modal-header">
          <h2>Secure Checkout</h2>
          <p>You're buying: <strong>{product.name}</strong></p>
        </div>

        <div className="modal-price-box">
          <span className="label">Total Amount</span>
          <span className="amount">₹{product.price.toLocaleString('en-IN')}</span>
        </div>

        <p className="payment-title">Choose Payment Method</p>

        <div className="payment-grid">
          <a href="#" className="payment-item" aria-label="Pay with Razorpay">
            <img src="https://razorpay.com/favicon.png" alt="Razorpay" width="30" height="30" />
            <span>Razorpay</span>
          </a>
          <a href="#" className="payment-item" aria-label="Pay with PayPal">
            <img src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_mark_37x23.jpg" alt="PayPal" width="40" height="30" style={{ objectFit: 'contain' }} />
            <span>PayPal</span>
          </a>
          <a href="#" className="payment-item" aria-label="Pay with Google Pay">
            <GPay />
            <span>Google Pay</span>
          </a>
          <a href="#" className="payment-item" aria-label="Pay with PhonePe">
            <img
              src="https://download.logo.wine/logo/PhonePe/PhonePe-Logo.wine.png"
              alt="PhonePe"
              width="60"
              height="30"
              style={{ objectFit: 'contain' }}
            />
            <span>PhonePe</span>
          </a>
        </div>

        <div className="modal-secure">
          <ShieldIcon />
          256-bit SSL encrypted · Your data is always safe
        </div>
      </div>
    </div>
  );
}

/* ─── App Root ───────────────────────────────────────────── */
export default function App() {
  const [theme, setTheme] = useState('dark');
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const products = [
    {
      id: 1, category: 'Audio',
      name: 'Nova Pro ANC Headset',
      price: 24900,
      img: '/products/headphones.png',
      desc: 'Studio-grade ANC with 55dB cancellation, 100hr playtime & spatial audio.',
    },
    {
      id: 2, category: 'Wearables',
      name: 'Ion Smartwatch Ultra',
      price: 32500,
      img: '/products/watch.png',
      desc: 'Titanium case, sapphire glass, military-grade durability & health AI.',
    },
    {
      id: 3, category: 'Creative',
      name: 'Cortex Pen Tablet Pro',
      price: 68900,
      img: '/products/tablet.png',
      desc: '16K pressure sensitivity, zero parallax — built for serious digital artists.',
    },
    {
      id: 4, category: 'Mobile',
      name: 'Aether Gen-7 Smartphone',
      price: 89900,
      img: '/products/phone.png',
      desc: 'Holographic edge display, 200MP primary sensor & 7nm AI chipset.',
    },
  ];

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
      document.querySelectorAll('[data-animate]').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.88) {
          el.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="app-root">
      <div className="bg-ambient" />
      <Header theme={theme} toggleTheme={toggleTheme} isScrolled={isScrolled} />

      <main>
        <Hero />
        <TrustStrip />

        {/* Products Section */}
        <section className="section-pad" id="products">
          <div className="container">
            <div className="section-header" data-animate>
              <div>
                <h2>Exclusive Drops</h2>
                <p>Premium hardware. Real Indian prices.</p>
              </div>
              <a href="#" className="section-header-link">
                View All <ArrowIcon />
              </a>
            </div>

            <div className="products-grid">
              {products.map(p => (
                <ProductCard key={p.id} product={p} onBuy={(prod) => {
                  setSelectedProduct(prod);
                  setIsModalOpen(true);
                }} />
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="section-pad" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="newsletter-card" data-animate>
              <h2>
                Join the <span className="gradient-text">Inner Circle</span>
              </h2>
              <p>
                Exclusive deals, early access to festival drops,
                and members-only prices — only for .in subscribers.
              </p>
              <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
                <input type="email" placeholder="you@example.in" aria-label="Email address" />
                <button type="submit" className="btn btn-primary">Subscribe</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <div className="logo" style={{ fontSize: '1.4rem' }}>
                <span className="gradient-text">CYBER</span>STORE
              </div>
              <p>India's gateway to premium electronics. We curate tomorrow's tech, today.</p>
            </div>

            <div className="footer-col">
              <h4>Shop</h4>
              <ul>
                <li><a href="#">Audio Gear</a></li>
                <li><a href="#">Wearables</a></li>
                <li><a href="#">Smartphones</a></li>
                <li><a href="#">Creative Tools</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Track Order</a></li>
                <li><a href="#">Returns</a></li>
                <li><a href="#">Warranty</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              Made with ❤️ in India &nbsp;·&nbsp; © 2026 CyberStore Technologies Pvt. Ltd. &nbsp;·&nbsp; All rights reserved.
            </p>
            <div className="footer-maintained">
              🌐 Website hosted &amp; maintained by&nbsp;<strong>~ADITI KALE</strong>
            </div>
          </div>
        </div>
      </footer>

      <PaymentModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
