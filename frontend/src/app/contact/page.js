'use client';
import { useState } from 'react';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);

    const update = (k, v) => setForm({ ...form, [k]: v });
    const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

    if (sent) return (
        <div style={{ padding: '80px 0', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>✅</div>
            <h2 style={{ fontFamily: 'Outfit', fontWeight: 900, marginBottom: '12px' }}>Message Sent!</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Our team will respond within 24 hours.</p>
            <button className="btn btn-primary" style={{ marginTop: '24px' }} onClick={() => setSent(false)}>Send Another</button>
        </div>
    );

    return (
        <div style={{ padding: '48px 0 80px' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <h1 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', marginBottom: '12px' }}>Get in <span className="text-gradient">Touch</span></h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Have questions about products, bulk orders, or delivery? We're happy to help.</p>
                </div>
                <div className="contact-layout">
                    <div className="contact-info">
                        {[
                            { icon: '📞', title: 'Phone', lines: ['1800-CIVIL-MART (toll free)', 'Mon–Sat, 9 AM – 6 PM'] },
                            { icon: '✉️', title: 'Email', lines: ['support@civilmart.com', 'b2b@civilmart.com'] },
                            { icon: '💬', title: 'Live Chat', lines: ['Chat available on the website', 'Mon–Fri, 9 AM – 8 PM'] },
                            { icon: '📍', title: 'Head Office', lines: ['Plot 42, Financial District', 'Hyderabad, Telangana 500032'] },
                        ].map((c) => (
                            <div key={c.title} className="contact-item">
                                <div className="contact-item-icon">{c.icon}</div>
                                <div>
                                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>{c.title}</div>
                                    {c.lines.map(l => <p key={l} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>{l}</p>)}
                                </div>
                            </div>
                        ))}
                    </div>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="grid-2">
                            <div className="form-group"><label className="label">Name *</label><input className="input" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your full name" required /></div>
                            <div className="form-group"><label className="label">Email *</label><input className="input" type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" required /></div>
                        </div>
                        <div className="grid-2">
                            <div className="form-group"><label className="label">Phone</label><input className="input" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" /></div>
                            <div className="form-group"><label className="label">Subject</label>
                                <select className="input" value={form.subject} onChange={e => update('subject', e.target.value)}>
                                    <option value="">Select subject</option>
                                    <option>Product inquiry</option><option>Bulk order / B2B</option><option>Delivery issue</option><option>Return & refund</option><option>Technical support</option><option>Other</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group"><label className="label">Message *</label><textarea className="input" rows={5} value={form.message} onChange={e => update('message', e.target.value)} placeholder="Tell us how we can help..." required /></div>
                        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>Send Message →</button>
                    </form>
                </div>
            </div>
            <style>{`
        .contact-layout { display: grid; grid-template-columns: 340px 1fr; gap: 48px; align-items: start; }
        .contact-info { display: flex; flex-direction: column; gap: 16px; }
        .contact-item { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-lg); padding: 20px; display: flex; gap: 16px; align-items: flex-start; }
        .contact-item-icon { width: 44px; height: 44px; background: var(--gradient-brand); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; flex-shrink: 0; }
        .contact-form { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-xl); padding: 36px; }
        @media (max-width: 1024px) { .contact-layout { grid-template-columns: 1fr; } }
      `}</style>
        </div>
    );
}
