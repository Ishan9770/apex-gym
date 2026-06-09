'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 500, suffix: '+', label: 'Active Members', desc: 'And growing every month' },
  { value: 20, suffix: '+', label: 'Certified Trainers', desc: 'World-class expertise' },
  { value: 10, suffix: '+', label: 'Years Experience', desc: 'Decade of excellence' },
  { value: 95, suffix: '%', label: 'Success Rate', desc: 'Proven transformations' },
];

function Counter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const inc = value / 70;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= value) { setCount(value); clearInterval(t); }
      else setCount(Math.floor(cur));
    }, 18);
    return () => clearInterval(t);
  }, [inView, value]);
  return <>{count}{suffix}</>;
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} style={{ background: '#111111', position: 'relative', padding: '5.5rem 3rem', overflow: 'hidden' }}>
      {/* Dividers */}
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div className="divider-gold" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />

      {/* Marquee background text */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', overflow: 'hidden', opacity: 0.025, pointerEvents: 'none' }}>
        <div className="marquee-track">
          {Array(8).fill('APEX GYM · ELITE FITNESS · TRANSFORM · ').map((t, i) => (
            <span key={i} className="font-display" style={{ fontSize: '7rem', color: '#fff', whiteSpace: 'nowrap', padding: '0 1.5rem', letterSpacing: '0.1em' }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', position: 'relative', zIndex: 1 }}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.7 }}
            style={{
              textAlign: 'center',
              padding: '0 2rem',
              borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none',
            }}
          >
            <div className="font-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: '#D4AF37', lineHeight: 1 }}>
              <Counter value={s.value} suffix={s.suffix} inView={inView} />
            </div>
            <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 500, letterSpacing: '0.05em', marginTop: '0.6rem' }}>{s.label}</div>
            <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.72rem', marginTop: '0.25rem' }}>{s.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
