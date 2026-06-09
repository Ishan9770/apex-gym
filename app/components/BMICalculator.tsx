'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Cat = 'Underweight' | 'Normal' | 'Overweight' | 'Obese';
const catCfg: Record<Cat, { color: string; bg: string; icon: string; advice: string }> = {
  Underweight: { color: '#60a5fa', bg: 'rgba(96,165,250,0.08)', icon: '↑', advice: 'Consider a caloric surplus with strength training to build healthy mass.' },
  Normal:      { color: '#4ade80', bg: 'rgba(74,222,128,0.08)',  icon: '✓', advice: 'Excellent! Maintain your healthy lifestyle with balanced diet and exercise.' },
  Overweight:  { color: '#fbbf24', bg: 'rgba(251,191,36,0.08)',  icon: '!', advice: 'A combination of cardio and strength training with a caloric deficit will help.' },
  Obese:       { color: '#f87171', bg: 'rgba(248,113,113,0.08)', icon: '!!', advice: 'Consult our nutritionist and certified trainer for a safe, personalized plan.' },
};

export default function BMICalculator() {
  const [h, setH] = useState('');
  const [w, setW] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [cat, setCat] = useState<Cat | null>(null);
  const [err, setErr] = useState('');

  const calc = () => {
    setErr('');
    const hn = parseFloat(h), wn = parseFloat(w);
    if (!hn || !wn || isNaN(hn) || isNaN(wn)) { setErr('Please enter valid height and weight.'); return; }
    if (hn < 50 || hn > 300) { setErr('Enter a valid height (50–300 cm).'); return; }
    if (wn < 10 || wn > 500) { setErr('Enter a valid weight (10–500 kg).'); return; }
    const b = parseFloat((wn / ((hn / 100) ** 2)).toFixed(1));
    setBmi(b);
    if (b < 18.5) setCat('Underweight');
    else if (b < 25) setCat('Normal');
    else if (b < 30) setCat('Overweight');
    else setCat('Obese');
  };

  const pct = bmi ? Math.min(Math.max(((bmi - 10) / 30) * 100, 0), 100) : 0;

  return (
    <section style={{ background: '#0A0A0A', padding: '7rem 0', position: 'relative' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
          {/* Left */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
              <span className="section-label">Health Tool</span>
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em', marginBottom: '1.25rem' }}>
              BMI<br /><span className="text-gold-gradient">CALCULATOR</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              Body Mass Index is a reliable indicator of healthy weight. Understand where you stand.
            </p>
            {[{ c: '#60a5fa', l: 'Underweight', r: '< 18.5' }, { c: '#4ade80', l: 'Normal', r: '18.5–24.9' }, { c: '#fbbf24', l: 'Overweight', r: '25–29.9' }, { c: '#f87171', l: 'Obese', r: '≥ 30' }].map(item => (
              <div key={item.l} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.7rem' }}>
                <div style={{ width: '0.65rem', height: '0.65rem', borderRadius: '2px', background: item.c, flexShrink: 0 }} />
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', width: '6rem' }}>{item.l}</span>
                <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem' }}>{item.r}</span>
              </div>
            ))}
          </div>

          {/* Right – form */}
          <div style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.06)', padding: '2.5rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', display: 'block', marginBottom: '0.5rem' }}>Height (cm)</label>
              <input value={h} onChange={e => setH(e.target.value)} placeholder="e.g. 175" type="number" className="input-gold" style={{ width: '100%', padding: '0.9rem 1rem', fontSize: '0.9rem' }} />
            </div>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', display: 'block', marginBottom: '0.5rem' }}>Weight (kg)</label>
              <input value={w} onChange={e => setW(e.target.value)} placeholder="e.g. 70" type="number" className="input-gold" style={{ width: '100%', padding: '0.9rem 1rem', fontSize: '0.9rem' }} />
            </div>
            {err && <p style={{ color: '#f87171', fontSize: '0.78rem', marginBottom: '0.75rem' }}>{err}</p>}
            <button className="btn-gold" style={{ width: '100%', padding: '1rem' }} onClick={calc}><span>CALCULATE BMI</span></button>

            <AnimatePresence>
              {bmi && cat && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  style={{ marginTop: '1.5rem', border: `1px solid ${catCfg[cat].color}30`, padding: '1.5rem', background: catCfg[cat].bg }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '0.4rem' }}>Your BMI Score</div>
                      <div className="font-display" style={{ fontSize: '3rem', color: catCfg[cat].color, lineHeight: 1 }}>{bmi}</div>
                    </div>
                    <div style={{ width: '2.75rem', height: '2.75rem', border: `1px solid ${catCfg[cat].color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: catCfg[cat].color, fontWeight: 700 }}>{catCfg[cat].icon}</div>
                  </div>
                  <div style={{ position: 'relative', margin: '0.75rem 0 1rem' }}>
                    <div className="bmi-bar" style={{ width: '100%' }} />
                    <motion.div initial={{ left: '0%' }} animate={{ left: `${pct}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
                      style={{ position: 'absolute', top: '-4px', width: '13px', height: '13px', background: '#fff', borderRadius: '50%', transform: 'translateX(-50%)', boxShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
                    />
                  </div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: catCfg[cat].color, marginBottom: '0.4rem' }}>{cat}</div>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', lineHeight: 1.65 }}>{catCfg[cat].advice}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
