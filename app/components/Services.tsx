'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  { icon: '🏋️', title: 'WEIGHT TRAINING', desc: 'Build strength with our premium free weights, barbells, and machines. Progressive overload programs tailored to your goals.', tag: 'Strength' },
  { icon: '👤', title: 'PERSONAL TRAINING', desc: '1-on-1 sessions with certified trainers who create bespoke programs, track your progress, and push your limits.', tag: 'Premium' },
  { icon: '🏃', title: 'CARDIO FITNESS', desc: 'State-of-the-art treadmills, ellipticals, and bikes. HIIT classes that torch calories and improve endurance.', tag: 'Endurance' },
  { icon: '🥊', title: 'CROSSFIT', desc: 'High-intensity functional movements that challenge your entire body. Community-driven training at its finest.', tag: 'Intensity' },
  { icon: '🥗', title: 'NUTRITION COACHING', desc: 'Personalized meal plans and macro tracking. Our nutritionists align your diet with your fitness goals for real results.', tag: 'Wellness' },
  { icon: '👥', title: 'GROUP CLASSES', desc: 'Yoga, Zumba, Spinning, and more. Train with energy and motivation in our vibrant community group sessions.', tag: 'Community' },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} style={{ background: '#0A0A0A', padding: '7rem 0', position: 'relative', overflow: 'hidden' }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.015,
        backgroundImage: 'repeating-linear-gradient(0deg,#D4AF37 0,transparent 1px,transparent 80px),repeating-linear-gradient(90deg,#D4AF37 0,transparent 1px,transparent 80px)',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
            <span className="section-label">What We Offer</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em', marginBottom: '1rem' }}>
            ELITE<br /><span className="text-gold-gradient">PROGRAMS</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.875rem', maxWidth: '28rem', lineHeight: 1.8 }}>
            Six pillars of transformation designed for every fitness level and ambition.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.05)' }}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="card-glow"
              style={{
                background: '#0A0A0A',
                padding: '2.5rem',
                position: 'relative',
                cursor: 'default',
              }}
            >
              <span style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(212,175,55,0.45)', fontWeight: 500 }}>{s.tag}</span>
              <div style={{ width: '3.2rem', height: '3.2rem', border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', fontSize: '1.4rem' }}>
                {s.icon}
              </div>
              <h3 className="font-display" style={{ fontSize: '1.5rem', color: '#fff', letterSpacing: '0.07em', marginBottom: '0.9rem' }}>{s.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.82rem', lineHeight: 1.75 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
