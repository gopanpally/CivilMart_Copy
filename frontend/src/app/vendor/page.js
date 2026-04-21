export default function VendorPage() {
    const STEPS = ['Register your business', 'Submit product catalogue', 'Get approved in 48h', 'Start selling nationwide'];
    const BENEFITS = [
        { icon: '📊', title: 'Sales Dashboard', desc: 'Real-time analytics, revenue tracking, and order management in one place' },
        { icon: '💰', title: 'Weekly Payouts', desc: 'Receive payments every week with transparent settlement reports' },
        { icon: '📦', title: 'Logistics Support', desc: 'Partner with our logistics network or use your own delivery' },
        { icon: '📢', title: 'Marketing Support', desc: 'Free product listings, featured placement options, and promotions' },
        { icon: '🤝', title: 'Account Manager', desc: 'Dedicated support to help grow your business on CivilMart' },
        { icon: '📄', title: 'GST & Compliance', desc: 'Automated GST filing reports and compliance documentation' },
    ];

    return (
        <div style={{ paddingBottom: '80px' }}>
            <div style={{ background: 'linear-gradient(135deg, hsl(220,20%,7%) 0%, hsl(25,20%,9%) 100%)', padding: '80px 0', textAlign: 'center', borderBottom: '1px solid var(--dark-border)' }}>
                <div className="container">
                    <div style={{ display: 'inline-flex', padding: '8px 20px', background: 'var(--orange-glow)', border: '1px solid var(--orange)', borderRadius: 'var(--radius-full)', color: 'var(--orange)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '20px' }}>🏪 Vendor / Seller Portal</div>
                    <h1 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '16px' }}>Sell on CivilMart —<br /><span className="text-gradient">Reach 10,000+ Buyers</span></h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '580px', margin: '0 auto 32px' }}>Join India's growing construction materials marketplace and expand your business across 150+ cities.</p>
                    <a href="mailto:vendor@civilmart.com" className="btn btn-primary btn-lg" style={{ display: 'inline-flex' }}>Apply to Sell →</a>
                </div>
            </div>
            <div className="container">
                <div className="section">
                    <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '48px' }}>Why Sell on <span className="text-gradient">CivilMart?</span></h2>
                    <div className="grid-3" style={{ gap: '20px' }}>
                        {BENEFITS.map(b => (
                            <div key={b.title} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 'var(--radius-lg)', padding: '24px', transition: 'var(--transition)' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '12px', background: 'var(--gradient-brand)', width: '52px', height: '52px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{b.icon}</div>
                                <div style={{ fontWeight: 700, marginBottom: '8px' }}>{b.title}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: '1.6' }}>{b.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="section" style={{ paddingTop: 0 }}>
                    <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '48px' }}>How to <span className="text-gradient">Get Started</span></h2>
                    <div className="grid-4">
                        {STEPS.map((s, i) => (
                            <div key={s} style={{ textAlign: 'center', padding: '24px' }}>
                                <div style={{ width: '64px', height: '64px', background: 'var(--gradient-brand)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontFamily: 'Outfit', fontWeight: 900, fontSize: '1.5rem', boxShadow: 'var(--shadow-orange)' }}>{i + 1}</div>
                                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s}</div>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '24px' }}>
                        <a href="mailto:vendor@civilmart.com" className="btn btn-primary btn-lg" style={{ display: 'inline-flex' }}>🚀 Start Selling Today</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
