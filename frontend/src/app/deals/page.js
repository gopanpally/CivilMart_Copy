'use client';
import { useState } from 'react';
import Link from 'next/link';

const DEALS = [
    { id: '1', name: 'UltraTech OPC 53 Cement Bulk Pack', originalPrice: 420, price: 310, unit: 'bag', emoji: '🧱', category: 'Cement', discount: 26, timeLeft: '11:45:23', minQty: 10 },
    { id: '2', name: 'JSW TMT Fe500D 12mm Bar', originalPrice: 62000, price: 52000, unit: 'ton', emoji: '⚙️', category: 'Steel', discount: 16, timeLeft: '08:20:10', minQty: 1 },
    { id: '3', name: 'Asian Paints Apex Exterior 20L', originalPrice: 5500, price: 3850, unit: 'can', emoji: '🎨', category: 'Paints', discount: 30, timeLeft: '23:10:00', minQty: 5 },
    { id: '4', name: 'Kajaria Vitrified Tiles 600x600', originalPrice: 2100, price: 1499, unit: 'box', emoji: '🔲', category: 'Tiles', discount: 29, timeLeft: '15:30:00', minQty: 20 },
    { id: '5', name: 'Finolex 4sqmm Copper Wire 90m', originalPrice: 2900, price: 2100, unit: 'coil', emoji: '⚡', category: 'Electrical', discount: 28, timeLeft: '06:00:00', minQty: 5 },
    { id: '6', name: 'Astral UPVC Pipe 4 inch (3m)', originalPrice: 480, price: 360, unit: 'piece', emoji: '💧', category: 'Plumbing', discount: 25, timeLeft: '18:00:00', minQty: 20 },
];

const BULK_DEALS = [
    { title: '50+ Cement Bags', desc: 'Get ₹50/bag off on orders above 50 bags', saving: '₹2,500+', emoji: '🧱' },
    { title: '10+ Tons Steel', desc: 'Flat ₹4,000/ton discount on bulk steel orders', saving: '₹40,000+', emoji: '⚙️' },
    { title: '200+ Tile Boxes', desc: '25% off on Kajaria & Somany tiles in bulk', saving: '₹92,500+', emoji: '🔲' },
    { title: 'Site-wide Combo', desc: 'Buy 3+ categories, get extra 5% off on total order', saving: 'Extra 5%', emoji: '🎁' },
];

export default function DealsPage() {
    const [added, setAdded] = useState({});
    const handleAdd = (id) => { setAdded(p => ({ ...p, [id]: true })); setTimeout(() => setAdded(p => ({ ...p, [id]: false })), 2000); };

    return (
        <div style={{ paddingBottom: '80px' }}>
            {/* Hero */}
            <div style={{ background: 'linear-gradient(135deg, hsl(20,40%,8%) 0%, hsl(220,20%,8%) 100%)', padding: '64px 0 48px', borderBottom: '1px solid var(--dark-border)' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px', animation: 'float 2s ease-in-out infinite' }}>🔥</div>
                    <h1 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 'clamp(2.2rem,4vw,3.2rem)', marginBottom: '12px' }}>
                        Flash Deals & <span className="text-gradient">Bulk Offers</span>
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>Limited time offers on cement, steel, tiles, paints & more. Save big on bulk orders!</p>
                </div>
            </div>

            <div className="container">
                {/* Flash Deals */}
                <div className="section">
                    <div className="section-header">
                        <div>
                            <h2 className="section-title">⚡ Flash Deals</h2>
                            <p className="section-subtitle">Offer ends today — grab them before they're gone!</p>
                        </div>
                    </div>
                    <div className="deals-grid">
                        {DEALS.map((deal) => (
                            <div key={deal.id} className="deal-card">
                                <div className="deal-badge">{deal.discount}% OFF</div>
                                <div className="deal-category">{deal.category}</div>
                                <div className="deal-emoji">{deal.emoji}</div>
                                <div className="deal-name">{deal.name}</div>
                                <div className="deal-timer">⏱ {deal.timeLeft}</div>
                                <div className="deal-pricing">
                                    <span className="deal-price">₹{deal.price.toLocaleString('en-IN')}</span>
                                    <span className="deal-original">₹{deal.originalPrice.toLocaleString('en-IN')}</span>
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '14px' }}>per {deal.unit} | Min order: {deal.minQty}</div>
                                <button className="deal-add-btn" onClick={() => handleAdd(deal.id)}>
                                    {added[deal.id] ? '✅ Added!' : '🛒 Add to Cart'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bulk Deals */}
                <div className="section" style={{ paddingTop: 0 }}>
                    <h2 className="section-title">📦 Bulk Order <span className="text-gradient">Discounts</span></h2>
                    <p className="section-subtitle">The more you order, the more you save — best for contractors & builders</p>
                    <div className="grid-4">
                        {BULK_DEALS.map((bd) => (
                            <div key={bd.title} className="bulk-deal-card">
                                <div className="bulk-deal-emoji">{bd.emoji}</div>
                                <div className="bulk-deal-saving">{bd.saving}</div>
                                <div className="bulk-deal-title">{bd.title}</div>
                                <div className="bulk-deal-desc">{bd.desc}</div>
                                <Link href="/b2b" className="btn btn-secondary btn-sm" style={{ marginTop: '16px', width: '100%', justifyContent: 'center' }}>Get Quote</Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        .deals-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; }
        .deal-card { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-lg); padding: 20px; position: relative; overflow: hidden; transition: var(--transition); display: flex; flex-direction: column; }
        .deal-card:hover { border-color: var(--orange); transform: translateY(-4px); box-shadow: var(--shadow-orange); }
        .deal-badge { position: absolute; top: 12px; right: 12px; background: var(--gradient-brand); color: #fff; font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: var(--radius-full); }
        .deal-category { font-size: 0.72rem; font-weight: 700; color: var(--orange); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }
        .deal-emoji { font-size: 2.5rem; margin-bottom: 10px; }
        .deal-name { font-weight: 700; font-size: 0.925rem; margin-bottom: 10px; line-height: 1.3; flex: 1; }
        .deal-timer { font-size: 0.8rem; color: var(--yellow); font-weight: 600; margin-bottom: 12px; }
        .deal-pricing { display: flex; align-items: center; gap: 10px; margin-bottom: 4px; }
        .deal-price { font-family: 'Outfit'; font-size: 1.4rem; font-weight: 900; color: var(--orange); }
        .deal-original { font-size: 0.875rem; color: var(--text-muted); text-decoration: line-through; }
        .deal-add-btn { width: 100%; padding: 10px; background: var(--dark-elevated); border: 1px solid var(--dark-border); border-radius: var(--radius-sm); color: var(--text-primary); font-weight: 600; cursor: pointer; transition: var(--transition); font-family: inherit; font-size: 0.875rem; }
        .deal-add-btn:hover { background: var(--gradient-brand); border-color: var(--orange); color: #fff; }
        .bulk-deal-card { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-lg); padding: 24px; text-align: center; transition: var(--transition); }
        .bulk-deal-card:hover { border-color: var(--orange); transform: translateY(-3px); }
        .bulk-deal-emoji { font-size: 2.5rem; margin-bottom: 12px; }
        .bulk-deal-saving { font-family: 'Outfit'; font-size: 2rem; font-weight: 900; color: var(--green); margin-bottom: 6px; }
        .bulk-deal-title { font-weight: 800; margin-bottom: 8px; }
        .bulk-deal-desc { font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; }
        @media (max-width: 768px) { .deals-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
        </div>
    );
}
