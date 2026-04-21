import Link from 'next/link';

export const metadata = { title: 'Blog & Resources' };

const posts = [
    { slug: 'cement-grades-guide', title: 'OPC vs PPC Cement: Which Grade Should You Use?', category: 'Buying Guide', readTime: '5 min', emoji: '🧱', excerpt: 'Learn the difference between OPC 53, OPC 43, and PPC cement to choose the right grade for your construction type.' },
    { slug: 'tmt-bar-guide', title: 'TMT Bar Grades Explained: Fe415, Fe500, Fe500D, Fe550', category: 'Buying Guide', readTime: '6 min', emoji: '⚙️', excerpt: 'Understanding steel grades is crucial for structural safety. Here\'s what every builder needs to know about TMT bars.' },
    { slug: 'waterproof-terrace', title: 'How to Waterproof Your Terrace: Step-by-Step Guide', category: 'How-To', readTime: '8 min', emoji: '🛡️', excerpt: 'A comprehensive DIY guide to waterproofing your terrace using liquid membranes, sheet membranes, and crystalline waterproofing.' },
    { slug: 'tile-selection-guide', title: 'Choosing the Right Tiles: Ceramic vs Vitrified vs Marble', category: 'Buying Guide', readTime: '5 min', emoji: '🔲', excerpt: 'Not sure which tile is right for your bathroom, kitchen, or living room? This guide covers everything you need to know.' },
    { slug: 'paint-interior', title: 'Interior Paint Buying Guide: Emulsion, Enamel & More', category: 'Buying Guide', readTime: '4 min', emoji: '🎨', excerpt: 'From choosing the right finish to estimating quantity — our complete interior paint guide.' },
    { slug: 'construction-calculator', title: 'How to Calculate Materials for Your New Home', category: 'Calculator', readTime: '7 min', emoji: '🧮', excerpt: 'Use our step-by-step method to estimate cement, sand, steel, and finishing materials for a 1000 sqft house.' },
];

export default function BlogPage() {
    return (
        <div style={{ paddingBottom: '80px' }}>
            <div style={{ background: 'var(--dark-surface)', padding: '60px 0', borderBottom: '1px solid var(--dark-border)', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 'clamp(2rem,4vw,2.8rem)', marginBottom: '12px' }}>📰 Resources & <span className="text-gradient">Blog</span></h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Buying guides, how-tos, and industry insights for builders & contractors</p>
                </div>
            </div>
            <div className="container" style={{ paddingTop: '48px' }}>
                <div className="grid-3" style={{ gap: '24px' }}>
                    {posts.map((post) => (
                        <div key={post.slug} className="surface-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ height: '160px', background: 'var(--dark-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem' }}>{post.emoji}</div>
                            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                                    <span className="badge-info" style={{ fontSize: '0.72rem' }}>{post.category}</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>⏱ {post.readTime} read</span>
                                </div>
                                <h3 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1rem', lineHeight: '1.3', marginBottom: '10px', flex: 1 }}>{post.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.6', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{post.excerpt}</p>
                                <span style={{ color: 'var(--orange)', fontWeight: 600, fontSize: '0.875rem' }}>Read More →</span>
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{ textAlign: 'center', marginTop: '48px' }}>
                    <Link href="/resources" className="btn btn-secondary btn-lg">🧮 Try Our Calculators</Link>
                </div>
            </div>
        </div>
    );
}
