import Link from 'next/link';

export const metadata = { title: 'About Us' };

const team = [
    { name: 'Arjun Reddy', role: 'CEO & Co-Founder', emoji: '👷', bio: '15 years in construction, ex-EPC project manager' },
    { name: 'Priya Nair', role: 'CTO', emoji: '💻', bio: 'Built supply chain platforms for Fortune 500 companies' },
    { name: 'Suresh Rao', role: 'Head of Procurement', emoji: '🏗️', bio: '20+ years sourcing construction materials across India' },
];

const milestones = [
    { year: '2019', event: 'CivilMart founded in Hyderabad with 500 products' },
    { year: '2020', event: 'Expanded to 10 cities across Telangana & Andhra Pradesh' },
    { year: '2021', event: 'Launched B2B portal — onboarded 1,000+ contractors' },
    { year: '2022', event: 'Crossed ₹50 Crore GMV, expanded to all major South Indian cities' },
    { year: '2023', event: '5,000+ product catalogue, 10,000+ registered users' },
    { year: '2024', event: 'Pan-India expansion, new mobile app, 50,000+ products' },
];

export default function AboutPage() {
    return (
        <div style={{ paddingBottom: '80px' }}>
            {/* Hero */}
            <div style={{ background: 'linear-gradient(135deg, hsl(220,20%,7%) 0%, hsl(25,20%,9%) 100%)', padding: '80px 0', textAlign: 'center', borderBottom: '1px solid var(--dark-border)' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 'clamp(2.2rem,4vw,3rem)', marginBottom: '16px' }}>
                        Building India's <span className="text-gradient">Construction Future</span>
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '680px', margin: '0 auto 32px' }}>
                        CivilMart was founded with one mission: make quality construction materials accessible, affordable, and deliverable to every builder across India.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'Outfit', fontSize: '2.5rem', fontWeight: 900, color: 'var(--orange)' }}>50K+</div><div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Products</div></div>
                        <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'Outfit', fontSize: '2.5rem', fontWeight: 900, color: 'var(--orange)' }}>10K+</div><div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Contractors</div></div>
                        <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'Outfit', fontSize: '2.5rem', fontWeight: 900, color: 'var(--orange)' }}>150+</div><div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Cities</div></div>
                        <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'Outfit', fontSize: '2.5rem', fontWeight: 900, color: 'var(--orange)' }}>₹200Cr+</div><div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>GMV</div></div>
                    </div>
                </div>
            </div>

            <div className="container">
                {/* Mission */}
                <div className="section">
                    <div className="grid-2" style={{ gap: '60px', alignItems: 'center' }}>
                        <div>
                            <h2 className="section-title">Our <span className="text-gradient">Mission</span></h2>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '20px' }}>We believe every builder — from a homeowner constructing their dream house to a large contracting firm managing multi-crore projects — deserves transparent pricing, reliable quality, and smooth delivery.</p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.05rem' }}>CivilMart digitizes the fragmented construction materials supply chain, connecting buyers directly with verified manufacturers and dealers nationwide.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            {['🎯 Transparent Pricing', '🚚 Reliable Delivery', '✅ Verified Quality', '📄 GST Compliant', '🤝 Trusted Partners', '💰 Best Value'].map((f) => (
                                <div key={f} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 'var(--radius-md)', padding: '16px', fontWeight: 600, fontSize: '0.9rem' }}>{f}</div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Team */}
                <div className="section" style={{ paddingTop: 0 }}>
                    <h2 className="section-title">Our <span className="text-gradient">Team</span></h2>
                    <div className="grid-3">
                        {team.map((m) => (
                            <div key={m.name} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 'var(--radius-lg)', padding: '28px', textAlign: 'center' }}>
                                <div style={{ fontSize: '3.5rem', width: '80px', height: '80px', background: 'var(--gradient-brand)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: 'var(--shadow-orange)' }}>{m.emoji}</div>
                                <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '4px' }}>{m.name}</div>
                                <div style={{ color: 'var(--orange)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '12px' }}>{m.role}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{m.bio}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Timeline */}
                <div className="section" style={{ paddingTop: 0 }}>
                    <h2 className="section-title">Our <span className="text-gradient">Journey</span></h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                        {milestones.map((m, i) => (
                            <div key={m.year} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', paddingBottom: '28px', position: 'relative' }}>
                                <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'var(--gradient-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: '0.8rem', flexShrink: 0, boxShadow: 'var(--shadow-orange)' }}>{m.year}</div>
                                {i < milestones.length - 1 && <div style={{ position: 'absolute', left: '25px', top: '52px', bottom: 0, width: '2px', background: 'var(--dark-border)' }} />}
                                <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 'var(--radius-md)', padding: '16px 20px', flex: 1, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{m.event}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
