'use client';
import { useState } from 'react';
import { Phone } from 'lucide-react';

function WhatsAppIcon(props) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
            <path d="M19.05 4.94A9.86 9.86 0 0 0 12.03 2a9.94 9.94 0 0 0-8.62 14.9L2 22l5.24-1.37A9.94 9.94 0 0 0 12.03 22C17.54 22 22 17.56 22 12.06a9.86 9.86 0 0 0-2.95-7.12ZM12.03 20.33a8.28 8.28 0 0 1-4.22-1.16l-.3-.18-3.11.81.83-3.03-.2-.31a8.28 8.28 0 1 1 7 3.87Zm4.54-6.2c-.25-.13-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.13-.17.25-.64.8-.78.96-.14.17-.29.19-.54.07-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.36-1.7-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.02 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.06.42 1.42.54.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z" />
        </svg>
    );
}

export default function B2BPage() {
    const [rfqForm, setRfqForm] = useState({ company: '', name: '', email: '', phone: '', gstin: '', items: [{ product: '', category: '', qty: '', unit: 'ton', notes: '' }], location: '', deadline: '' });
    const [submitted, setSubmitted] = useState(false);
    const whatsappMessage = encodeURIComponent('Hey Sai, I am texting you regarding bulk order for my site.');
    const whatsappHref = `https://wa.me/919398589479?text=${whatsappMessage}`;
    const update = (k, v) => setRfqForm({ ...rfqForm, [k]: v });
    const updateItem = (i, k, v) => { const items = [...rfqForm.items]; items[i][k] = v; setRfqForm({ ...rfqForm, items }); };
    const addItem = () => setRfqForm({ ...rfqForm, items: [...rfqForm.items, { product: '', category: '', qty: '', unit: 'ton', notes: '' }] });
    const removeItem = (i) => setRfqForm({ ...rfqForm, items: rfqForm.items.filter((_, idx) => idx !== i) });

    const features = [
        { icon: 'phone', title: 'Bulk Order Support', desc: 'Call Sai Krishna Reddy on +91 9398589479 for direct bulk order assistance' },
        { icon: 'whatsapp', title: 'WhatsApp Support', desc: 'Send your material list on WhatsApp to +91 9398589479 for a quick response' },
        { icon: '🔄', title: 'Recurring Orders', desc: 'Schedule automatic re-orders for your ongoing projects' },
        { icon: '💳', title: 'Credit Terms', desc: 'Net-30/45/60 credit terms for registered businesses' },
        { icon: '📊', title: 'Order Dashboard', desc: 'Dedicated dashboard with analytics and order tracking' },
        { icon: '🤝', title: 'Account Manager', desc: 'Dedicated account manager for enterprise clients' },
    ];

    if (submitted) return (
        <div style={{ padding: '80px 0', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🎯</div>
            <h1 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: '2rem', marginBottom: '12px' }}>RFQ Submitted!</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Our B2B team will reach out within 4 business hours with a custom quote.</p>
            <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Submit Another RFQ</button>
        </div>
    );

    return (
        <div style={{ paddingBottom: '80px' }}>
            {/* Hero */}
            <div className="b2b-page-hero">
                <div className="container">
                    <div className="b2b-hero-badge">Bulk order assistance</div>
                    <h1>Contact Sai Krishna Reddy for bulk supply orders</h1>
                    <p>
                        For cement, steel, sand, plumbing, tiles, and project materials, call directly or send your
                        requirement on WhatsApp for quick support.
                    </p>
                    <div className="b2b-hero-actions">
                        <a href="tel:+919398589479" className="btn btn-primary b2b-contact-button">
                            <Phone className="h-4 w-4 text-blue-500" />
                            <span>+91 9398589479</span>
                        </a>
                        <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn-secondary b2b-contact-button">
                            <WhatsAppIcon className="h-4 w-4 text-green-500" />
                            <span>WhatsApp +91 9398589479</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="container">
                {/* Features Grid */}
                <div className="section-sm">
                    <div className="b2b-features-grid">
                        {features.map((f) => (
                            <div key={f.title} className="b2b-feature-card">
                                <div className={`b2b-feature-icon ${f.icon === 'whatsapp' ? 'b2b-feature-icon-whatsapp' : ''}`}>
                                    {f.icon === 'phone' ? (
                                        <Phone className="h-6 w-6 text-blue-500" />
                                    ) : f.icon === 'whatsapp' ? (
                                        <WhatsAppIcon className="h-6 w-6 text-green-500" />
                                    ) : (
                                        f.icon
                                    )}
                                </div>
                                <div>
                                    <div className="b2b-feature-title">{f.title}</div>
                                    <div className="b2b-feature-desc">{f.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RFQ Form */}
                <div id="rfq" className="rfq-section">
                    <div className="rfq-col">
                        <h2 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: '2rem', marginBottom: '8px' }}>Submit a <span className="text-gradient">Quote Request</span></h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Tell us what you need and we'll send you a custom quote within 24 hours.</p>

                        <div className="rfq-form">
                            <h3 className="rfq-section-title">Company Information</h3>
                            <div className="grid-2">
                                <div className="form-group"><label className="label">Company Name *</label><input className="input" value={rfqForm.company} onChange={e => update('company', e.target.value)} placeholder="ABC Constructions Pvt Ltd" /></div>
                                <div className="form-group"><label className="label">GSTIN</label><input className="input" value={rfqForm.gstin} onChange={e => update('gstin', e.target.value)} placeholder="29AABCX1234M1Z5" /></div>
                                <div className="form-group"><label className="label">Contact Person *</label><input className="input" value={rfqForm.name} onChange={e => update('name', e.target.value)} placeholder="Rajesh Kumar" /></div>
                                <div className="form-group"><label className="label">Phone *</label><input className="input" value={rfqForm.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" /></div>
                            </div>
                            <div className="form-group"><label className="label">Email *</label><input className="input" type="email" value={rfqForm.email} onChange={e => update('email', e.target.value)} placeholder="you@company.com" /></div>

                            <h3 className="rfq-section-title">Material Requirements</h3>
                            {rfqForm.items.map((item, i) => (
                                <div key={i} className="rfq-item">
                                    <div className="rfq-item-header">
                                        <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Item {i + 1}</span>
                                        {rfqForm.items.length > 1 && <button onClick={() => removeItem(i)} style={{ color: 'var(--red)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}>Remove</button>}
                                    </div>
                                    <div className="grid-2">
                                        <div className="form-group"><label className="label">Product Name</label><input className="input" value={item.product} onChange={e => updateItem(i, 'product', e.target.value)} placeholder="TMT Bar 12mm" /></div>
                                        <div className="form-group"><label className="label">Category</label>
                                            <select className="input" value={item.category} onChange={e => updateItem(i, 'category', e.target.value)}>
                                                <option value="">Select category</option>
                                                <option>Cement</option><option>Steel & Iron</option><option>Bricks</option><option>Sand</option><option>Tiles</option><option>Paints</option><option>Plumbing</option><option>Electrical</option><option>Hardware</option>
                                            </select>
                                        </div>
                                        <div className="form-group"><label className="label">Quantity</label><input className="input" type="number" value={item.qty} onChange={e => updateItem(i, 'qty', e.target.value)} placeholder="100" /></div>
                                        <div className="form-group"><label className="label">Unit</label>
                                            <select className="input" value={item.unit} onChange={e => updateItem(i, 'unit', e.target.value)}>
                                                {['ton', 'bag', 'kg', 'piece', 'box', 'sqft', 'meter', 'litre', 'brass'].map(u => <option key={u}>{u}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button className="btn btn-secondary btn-sm" onClick={addItem}>+ Add Another Item</button>

                            <div className="grid-2" style={{ marginTop: '20px' }}>
                                <div className="form-group"><label className="label">Delivery Location</label><input className="input" value={rfqForm.location} onChange={e => update('location', e.target.value)} placeholder="Hyderabad, Telangana" /></div>
                                <div className="form-group"><label className="label">Required By</label><input className="input" type="date" value={rfqForm.deadline} onChange={e => update('deadline', e.target.value)} /></div>
                            </div>

                            <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }} onClick={() => setSubmitted(true)}>
                                Submit RFQ Request →
                            </button>
                        </div>
                    </div>

                    <div className="rfq-info-col">
                        <div className="rfq-info-card">
                            <h3 style={{ fontWeight: 800, marginBottom: '20px' }}>⚡ What Happens Next?</h3>
                            {['Submit your RFQ form', 'Our team reviews in 2h', 'Custom quote sent within 24h', 'Negotiate & finalize terms', 'Delivery scheduled'].map((s, i) => (
                                <div key={s} className="rfq-step-item">
                                    <div className="rfq-step-num">{i + 1}</div>
                                    <div className="rfq-step-text">{s}</div>
                                </div>
                            ))}
                        </div>
                        <div className="rfq-contact-card">
                            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>📞</div>
                            <h4 style={{ fontWeight: 700, marginBottom: '8px' }}>Talk to Sai Krishna Reddy</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>
                                For bulk order supply, call directly or send a WhatsApp message.
                            </p>
                            <a href="tel:+919398589479" className="btn btn-primary b2b-contact-button" style={{ width: '100%', justifyContent: 'center' }}>
                                <Phone className="h-4 w-4 text-blue-500" />
                                <span>+91 9398589479</span>
                            </a>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-secondary b2b-contact-button"
                                style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
                            >
                                <WhatsAppIcon className="h-4 w-4 text-green-500" />
                                <span>WhatsApp +91 9398589479</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .b2b-page-hero { background: linear-gradient(180deg, #f8fbff 0%, #ffffff 100%); padding: 56px 0; text-align: center; border-bottom: 1px solid #e2e8f0; margin-bottom: 0; }
        .b2b-hero-badge { display: inline-flex; padding: 8px 20px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 999px; color: #1d4ed8; font-size: 0.9rem; font-weight: 600; margin-bottom: 20px; }
        .b2b-page-hero h1 { font-family: 'Outfit'; font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 900; margin-bottom: 16px; color: #0f172a; }
        .b2b-page-hero p { color: #475569; font-size: 1.05rem; max-width: 700px; margin: 0 auto; }
        .b2b-hero-actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-top: 28px; }
        .b2b-contact-button { display: inline-flex; align-items: center; gap: 10px; }
        .b2b-features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .b2b-feature-card { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-lg); padding: 20px; display: flex; align-items: flex-start; gap: 16px; transition: var(--transition); }
        .b2b-feature-card:hover { border-color: var(--orange); transform: translateY(-3px); }
        .b2b-feature-icon { font-size: 2rem; background: var(--gradient-brand); width: 52px; height: 52px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .b2b-feature-icon-whatsapp { background: #ecfdf3; border: 1px solid #86efac; }
        .b2b-feature-title { font-weight: 700; margin-bottom: 6px; }
        .b2b-feature-desc { font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; }
        .rfq-section { display: grid; grid-template-columns: 1fr 340px; gap: 40px; padding: 60px 0; }
        .rfq-form { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-lg); padding: 32px; }
        .rfq-section-title { font-weight: 800; font-size: 1rem; color: var(--orange); text-transform: uppercase; letter-spacing: 1px; margin: 24px 0 16px; padding-bottom: 10px; border-bottom: 1px solid var(--dark-border); }
        .rfq-section-title:first-of-type { margin-top: 0; }
        .rfq-item { background: var(--dark-elevated); border-radius: var(--radius-md); padding: 16px; margin-bottom: 12px; }
        .rfq-item-header { display: flex; justify-content: space-between; margin-bottom: 12px; }
        .rfq-info-col { display: flex; flex-direction: column; gap: 20px; }
        .rfq-info-card { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-lg); padding: 24px; }
        .rfq-step-item { display: flex; align-items: center; gap: 14px; padding: 10px 0; border-bottom: 1px solid var(--dark-border); }
        .rfq-step-item:last-child { border-bottom: none; }
        .rfq-step-num { width: 28px; height: 28px; border-radius: 50%; background: var(--gradient-brand); color: #fff; font-weight: 800; font-size: 0.8rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .rfq-step-text { font-size: 0.875rem; color: var(--text-secondary); }
        .rfq-contact-card { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-lg); padding: 24px; text-align: center; }
        @media (max-width: 1024px) { .rfq-section { grid-template-columns: 1fr; } .b2b-features-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .b2b-features-grid { grid-template-columns: 1fr; } }
      `}</style>
        </div>
    );
}
