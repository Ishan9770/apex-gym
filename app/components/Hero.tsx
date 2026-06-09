'use client';
import { motion } from 'framer-motion';

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' }}>
      {/* BG image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        filter: 'brightness(0.5)',
      }} />
      {/* Overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,10,0.25) 0%, rgba(10,10,10,0.15) 35%, rgba(10,10,10,0.75) 72%, #0A0A0A 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.55) 0%, transparent 65%)' }} />

      {/* Right accent line */}
      <div style={{ position: 'absolute', top: 0, right: '5rem', width: '1px', height: '100%', background: 'linear-gradient(180deg, transparent, rgba(212,175,55,0.2), transparent)' }} />

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="float-anim"
        style={{
          position: 'absolute', top: '8rem', right: '5rem',
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(212,175,55,0.2)',
          padding: '1.25rem 1.75rem',
          textAlign: 'center',
        }}
      >
        <div className="font-display" style={{ fontSize: '2.5rem', color: '#D4AF37', lineHeight: 1 }}>500+</div>
        <div style={{ fontSize: '0.55rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>Members</div>
      </motion.div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, padding: '0 3rem 6rem', maxWidth: '1200px' }}>
        {/* Pre-label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}
        >
          <div style={{ width: '3rem', height: '1px', background: '#D4AF37' }} />
          <span className="section-label">Since 2014 · Raipur&apos;s #1 Gym</span>
        </motion.div>

        {/* Headline */}
        <div style={{ overflow: 'hidden', marginBottom: '0.25rem' }}>
          <motion.h1
            initial={{ y: 110, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display"
            style={{ fontSize: 'clamp(4rem, 11vw, 9rem)', lineHeight: '0.95', color: '#fff', margin: 0 }}
          >
            TRANSFORM
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: '1rem' }}>
          <motion.h1
            initial={{ y: 110, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display text-gold-gradient"
            style={{ fontSize: 'clamp(4rem, 11vw, 9rem)', lineHeight: '0.95', margin: 0 }}
          >
            YOUR BODY.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="font-serif"
          style={{ fontStyle: 'italic', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}
        >
          Transform Your Life.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7 }}
          style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem', maxWidth: '32rem', lineHeight: 1.75, marginBottom: '2.5rem' }}
        >
          Expert trainers, world-class equipment, and personalized fitness programs designed to unlock your peak potential.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.7 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}
        >
          <button
            className="btn-gold"
            style={{ padding: '1rem 2.75rem', fontSize: '0.75rem' }}
            onClick={() => scrollTo('pricing')}
          >
            <span>JOIN NOW</span>
          </button>
          <button
            className="btn-outline-gold"
            style={{ padding: '1rem 2.75rem', fontSize: '0.75rem' }}
            onClick={() => scrollTo('trial')}
          >
            FREE TRIAL
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          {[
            { v: '500+', l: 'Active Members' },
            { v: '20+', l: 'Certified Trainers' },
            { v: '10+', l: 'Years Experience' },
            { v: '95%', l: 'Success Rate' },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display" style={{ fontSize: '1.6rem', color: '#D4AF37', lineHeight: 1 }}>{s.v}</div>
              <div style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
      >
        <span style={{ fontSize: '0.58rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ width: '1px', height: '2rem', background: 'linear-gradient(180deg, rgba(212,175,55,0.5), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
