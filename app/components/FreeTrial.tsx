'use client';
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

const goals = ['Weight Loss', 'Muscle Gain', 'Endurance', 'Flexibility', 'Overall Fitness', 'Athletic Performance'];

export default function FreeTrial() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [form, setForm] = useState({ name: '', phone: '', email: '', goal: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^\d{10}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.goal) errs.goal = 'Please select a fitness goal';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setDone(true);
  };

  return (
    <section id="trial" ref={ref} style={{ background: '#111111', padding: '7rem 0', position: 'relative', overflow: 'hidden' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      {/* Decorative bg — z-index 0 so it never overlaps form */}
      <div style={{ position: 'absolute', right: 0, top: 0, width: '50%', height: '100%', background: 'linear-gradient(135deg,transparent,#D4AF37)', opacity: 0.03, pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start', position: 'relative', zIndex: 2 }}>
        {/* Left */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
            <span className="section-label">Risk Free</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em', marginBottom: '1.5rem' }}>
            CLAIM YOUR<br /><span className="text-gold-gradient">FREE TRIAL</span>
          </h2>
          <p className="font-serif" style={{ fontStyle: 'italic', fontSize: '1.15rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.75, marginBottom: '2rem' }}>
            Experience Apex for free — no credit card, no commitment.
          </p>
          {['Full access to all facilities for 1 day', 'Complimentary fitness assessment', 'Nutrition consultation included', 'No credit card required'].map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.9rem' }}>
              <div style={{ width: '1.1rem', height: '1.1rem', border: '1px solid rgba(212,175,55,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#D4AF37' }}>
                <FiCheck size={11} />
              </div>
              <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem' }}>{item}</span>
            </div>
          ))}
        </motion.div>

        {/* Right */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} style={{ position: 'relative', zIndex: 3 }}>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                style={{ background: '#161616', border: '1px solid rgba(212,175,55,0.3)', padding: '3rem 2rem', textAlign: 'center', position: 'relative', zIndex: 3 }}
              >
                <div style={{ width: '4rem', height: '4rem', border: '2px solid #D4AF37', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#D4AF37' }}>
                  <FiCheck size={28} />
                </div>
                <h3 className="font-display" style={{ fontSize: '2rem', color: '#fff', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>YOU&apos;RE IN!</h3>
                <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                  Your free trial has been booked. Our team will call you within 24 hours to confirm your session.
                </p>
                <div className="font-serif" style={{ fontStyle: 'italic', color: '#D4AF37', fontSize: '0.95rem' }}>Welcome to the Apex family.</div>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit}
                style={{ background: 'rgba(17,17,17,0.98)', border: '1px solid rgba(255,255,255,0.08)', padding: '2.5rem', position: 'relative', zIndex: 3 }}
              >
                {(['name', 'phone', 'email'] as const).map((field) => (
                  <div key={field} style={{ marginBottom: '1.25rem' }}>
                    <label style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', display: 'block', marginBottom: '0.5rem' }}>
                      {field === 'name' ? 'Full Name' : field === 'phone' ? 'Phone Number' : 'Email Address'}
                    </label>
                    <input
                      type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                      value={form[field]}
                      onChange={e => setForm({ ...form, [field]: e.target.value })}
                      placeholder={field === 'name' ? 'Your full name' : field === 'phone' ? '10-digit mobile number' : 'your@email.com'}
                      className="input-gold"
                      style={{ width: '100%', padding: '0.9rem 1rem', fontSize: '0.88rem' }}
                    />
                    {errors[field] && <p style={{ color: '#f87171', fontSize: '0.72rem', marginTop: '0.3rem' }}>{errors[field]}</p>}
                  </div>
                ))}

                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', display: 'block', marginBottom: '0.75rem' }}>Fitness Goal</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    {goals.map(g => (
                      <button key={g} type="button"
                        onClick={() => setForm({ ...form, goal: g })}
                        style={{ padding: '0.65rem 1rem', fontSize: '0.75rem', border: `1px solid ${form.goal === g ? '#D4AF37' : 'rgba(255,255,255,0.1)'}`, color: form.goal === g ? '#D4AF37' : 'rgba(255,255,255,0.4)', background: form.goal === g ? 'rgba(212,175,55,0.08)' : 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', fontFamily: 'inherit' }}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                  {errors.goal && <p style={{ color: '#f87171', fontSize: '0.72rem', marginTop: '0.4rem' }}>{errors.goal}</p>}
                </div>

                <button type="submit" className="btn-gold" style={{ width: '100%', padding: '1rem' }}><span>CLAIM FREE TRIAL</span></button>
                <p style={{ color: 'rgba(255,255,255,0.15)', fontSize: '0.72rem', textAlign: 'center', marginTop: '0.75rem' }}>By submitting, you agree to be contacted by our team.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
