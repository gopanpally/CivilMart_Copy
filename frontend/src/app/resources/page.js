'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function Slider({ label, value, min, max, step, unit, onChange }) {
    return (
        <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label className="label">{label}</label>
                <span style={{ fontWeight: 700, color: 'var(--orange)', fontFamily: 'Outfit' }}>{value.toLocaleString()} {unit}</span>
            </div>
            <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} style={{ width: '100%', accentColor: 'var(--orange)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <span>{min.toLocaleString()} {unit}</span><span>{max.toLocaleString()} {unit}</span>
            </div>
        </div>
    );
}

const CALCS = [
    { id: 'cement', label: 'Cement Calculator', icon: '🧱' },
    { id: 'paint', label: 'Paint Calculator', icon: '🎨' },
    { id: 'tiles', label: 'Tiles Calculator', icon: '🔲' },
    { id: 'steel', label: 'Steel Calculator', icon: '⚙️' },
];

function ResourcesContent() {
    const searchParams = useSearchParams();
    const [activeCalc, setActiveCalc] = useState(searchParams.get('calc') || 'cement');

    // Cement
    const [area, setArea] = useState(1000);
    const [floors, setFloors] = useState(2);
    const cementBags = Math.ceil(area * floors * 0.4);

    // Paint
    const [wallArea, setWallArea] = useState(500);
    const [coats, setCoats] = useState(2);
    const paintLitres = Math.ceil(wallArea * coats / 140);

    // Tiles
    const [tileArea, setTileArea] = useState(300);
    const [waste, setWaste] = useState(10);
    const tileBoxes = Math.ceil((tileArea * (1 + waste / 100)) / 1.08);

    // Steel
    const [slabArea, setSlabArea] = useState(500);
    const [slabThick, setSlabThick] = useState(125);
    const steelKg = Math.ceil(slabArea * slabThick / 1000 * 2400 * 0.007);

    return (
        <div style={{ paddingBottom: '80px' }}>
            {/* Hero */}
            <div style={{ background: 'var(--dark-surface)', borderBottom: '1px solid var(--dark-border)', padding: '60px 0 48px', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '12px' }}>
                        🧮 Material <span className="text-gradient">Calculators</span>
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto' }}>
                        Estimate exactly what you need — no more over-ordering or running short on materials.
                    </p>
                </div>
            </div>

            <div className="container" style={{ paddingTop: '48px' }}>
                {/* Tabs */}
                <div className="calc-tabs">
                    {CALCS.map((c) => (
                        <button key={c.id} className={`calc-tab-btn${activeCalc === c.id ? ' active' : ''}`} onClick={() => setActiveCalc(c.id)}>
                            {c.icon} {c.label}
                        </button>
                    ))}
                </div>

                <div className="calc-layout">
                    {/* Calculator Panel */}
                    <div className="calc-panel">
                        {activeCalc === 'cement' && (
                            <>
                                <h2 className="calc-title">🧱 Cement Calculator</h2>
                                <p className="calc-subtitle">Estimate bags of cement needed for concrete slab construction</p>
                                <Slider label="Built-up Area" value={area} min={100} max={10000} step={50} unit="sq ft" onChange={setArea} />
                                <Slider label="Number of Floors" value={floors} min={1} max={10} step={1} unit="floors" onChange={setFloors} />
                                <div className="calc-result">
                                    <div className="calc-result-label">Estimated Cement Required</div>
                                    <div className="calc-result-value">{cementBags.toLocaleString()}</div>
                                    <div className="calc-result-unit">bags (50kg each)</div>
                                    <div className="calc-result-note">*Includes 10% wastage allowance. Actual usage may vary by mix ratio (M20/M25).</div>
                                </div>
                            </>
                        )}
                        {activeCalc === 'paint' && (
                            <>
                                <h2 className="calc-title">🎨 Paint Calculator</h2>
                                <p className="calc-subtitle">Calculate litres of paint needed for walls and ceilings</p>
                                <Slider label="Total Wall Area" value={wallArea} min={50} max={5000} step={25} unit="sq ft" onChange={setWallArea} />
                                <Slider label="Number of Coats" value={coats} min={1} max={4} step={1} unit="coats" onChange={setCoats} />
                                <div className="calc-result">
                                    <div className="calc-result-label">Paint Required (Interior/Exterior)</div>
                                    <div className="calc-result-value">{paintLitres}</div>
                                    <div className="calc-result-unit">litres</div>
                                    <div className="calc-result-note">*Based on 140 sq ft coverage per litre per coat (standard emulsion).</div>
                                </div>
                            </>
                        )}
                        {activeCalc === 'tiles' && (
                            <>
                                <h2 className="calc-title">🔲 Tiles Calculator</h2>
                                <p className="calc-subtitle">Find out how many tile boxes for your floor or wall area</p>
                                <Slider label="Area to Tile" value={tileArea} min={10} max={2000} step={10} unit="sq ft" onChange={setTileArea} />
                                <Slider label="Wastage %" value={waste} min={5} max={20} step={1} unit="%" onChange={setWaste} />
                                <div className="calc-result">
                                    <div className="calc-result-label">Boxes Required (600x600mm tiles)</div>
                                    <div className="calc-result-value">{tileBoxes}</div>
                                    <div className="calc-result-unit">boxes (1.08 sqm each)</div>
                                    <div className="calc-result-note">*Based on 600x600mm tiles with {waste}% wastage. Adjust for other sizes.</div>
                                </div>
                            </>
                        )}
                        {activeCalc === 'steel' && (
                            <>
                                <h2 className="calc-title">⚙️ Steel Calculator</h2>
                                <p className="calc-subtitle">Estimate TMT bar weight for RCC slabs</p>
                                <Slider label="Slab Area" value={slabArea} min={50} max={5000} step={50} unit="sq ft" onChange={setSlabArea} />
                                <Slider label="Slab Thickness" value={slabThick} min={100} max={300} step={25} unit="mm" onChange={setSlabThick} />
                                <div className="calc-result">
                                    <div className="calc-result-label">Steel Required</div>
                                    <div className="calc-result-value">{(steelKg / 1000).toFixed(2)}</div>
                                    <div className="calc-result-unit">tons ({steelKg.toLocaleString()} kg)</div>
                                    <div className="calc-result-note">*Approximate. Consult your structural engineer for exact quantities.</div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Resources sidebar */}
                    <div className="resources-sidebar">
                        <div className="resource-card">
                            <h3 style={{ fontWeight: 800, marginBottom: '16px' }}>📚 Buying Guides</h3>
                            {['How to choose the right cement grade', 'Understanding TMT bar grades', 'Tile selection for different areas', 'Waterproofing your terrace & bathroom', 'Electrical wiring basics for new homes'].map((g) => (
                                <div key={g} className="guide-item">{g}</div>
                            ))}
                        </div>
                        <div className="resource-card">
                            <h3 style={{ fontWeight: 800, marginBottom: '16px' }}>🎥 Video Tutorials</h3>
                            {['Cement mixing ratios (M20/M25)', 'How to lay tiles step by step', 'Plumbing basics for home owners', 'Electrical safety basics'].map((v) => (
                                <div key={v} className="guide-item">▶ {v}</div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .calc-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 32px; }
        .calc-tab-btn { padding: 10px 20px; border-radius: var(--radius-full); background: var(--dark-elevated); border: 1px solid var(--dark-border); color: var(--text-secondary); font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: var(--transition); font-family: inherit; }
        .calc-tab-btn.active, .calc-tab-btn:hover { border-color: var(--orange); color: var(--orange); background: var(--orange-glow); }
        .calc-layout { display: grid; grid-template-columns: 1fr 340px; gap: 32px; }
        .calc-panel { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-xl); padding: 36px; }
        .calc-title { font-family: 'Outfit'; font-size: 1.8rem; font-weight: 900; margin-bottom: 8px; }
        .calc-subtitle { color: var(--text-secondary); margin-bottom: 32px; }
        .calc-result { background: linear-gradient(135deg, hsl(25,30%,10%) 0%, hsl(220,20%,9%) 100%); border: 1px solid hsla(24,95%,53%,0.3); border-radius: var(--radius-lg); padding: 28px; text-align: center; margin-top: 12px; }
        .calc-result-label { font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 8px; font-weight: 600; }
        .calc-result-value { font-family: 'Outfit'; font-size: 4rem; font-weight: 900; color: var(--orange); line-height: 1; margin-bottom: 4px; }
        .calc-result-unit { font-size: 1rem; color: var(--text-secondary); margin-bottom: 16px; }
        .calc-result-note { font-size: 0.78rem; color: var(--text-muted); line-height: 1.5; }
        .resources-sidebar { display: flex; flex-direction: column; gap: 20px; }
        .resource-card { background: var(--dark-card); border: 1px solid var(--dark-border); border-radius: var(--radius-lg); padding: 22px; }
        .guide-item { padding: 10px 0; border-bottom: 1px solid var(--dark-border); font-size: 0.875rem; color: var(--text-secondary); cursor: pointer; transition: var(--transition); }
        .guide-item:last-child { border-bottom: none; }
        .guide-item:hover { color: var(--orange); padding-left: 4px; }
        @media (max-width: 1024px) { .calc-layout { grid-template-columns: 1fr; } }
      `}</style>
        </div>
    );
}

export default function ResourcesPage() {
    return <Suspense><ResourcesContent /></Suspense>;
}
