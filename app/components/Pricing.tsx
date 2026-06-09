'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCheck, FiStar } from 'react-icons/fi';

const plans = [
  {
    name: 'Monthly', price: '999', period: '/month',
    desc: 'Perfect for trying out our world-class facility',
    features: ['Full gym access', 'Group classes (2/week)', 'Locker room access', 'Body composition analysis', 'Fitness assessment'],
    popular: false,
  },
  {
    name: 'Quarterly', price: '2,499', period: '/3 months',
    desc: 'Our most flexible option for serious athletes',
    features: ['Everything in Monthly', 'Unlimited group classes', 'Nutrition consultation (1x)', 'Personal trainer session (2x)', 'Supplement discount 10%', 'Guest pass (2x/month)'],
    popular: false,
  },
  {
    name: 'Annual', price: '7,999', period: '/year',
    desc: 'The ultimate commitment to your transformation',
    features: ['Everything in Quarterly', 'Unlimited personal training', 'Monthly nutrition coaching', 'Priority booking for classes', 'Supplement discount 20%', 'Unlimited guest passes', '24/7 gym access'],
    popular: true,
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" ref={ref} style={{ background: '#0A0A0A', padding: '7rem 0', position: 'relative', overflow: 'hidden' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '40rem', height: '40rem', borderRadius: '50%', background: 'radial-gradient(circle,#D4AF37 0%,transparent 70%)', opacity: 0.03, pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
            <span className="section-label">Investment in Yourself</span>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em' }}>
            MEMBERSHIP<br /><span className="text-gold-gradient">PLANS</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', alignItems: 'start' }}>
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="card-glow"
              style={{
                padding: '2.5rem',
                background: plan.popular ? 'linear-gradient(180deg,rgba(212,175,55,0.06) 0%,rgba(10,10,10,0) 100%)' : '#111111',
                border: plan.popular ? '1px solid #D4AF37' : '1px solid rgba(255,255,255,0.06)',
                position: 'relative',
                marginTop: plan.popular ? '-1.5rem' : 0,
              }}
            >
              {plan.popular && (
                <div style={{ position: 'absolute', top: '-1rem', left: '50%', transform: 'translateX(-50%)', background: '#D4AF37', padding: '0.35rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}>
                  <FiStar size={11} style={{ color: '#0A0A0A' }} />
                  <span style={{ color: '#0A0A0A', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Most Popular</span>
                </div>
              )}
              <div style={{ fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(212,175,55,0.5)', fontWeight: 600, marginBottom: '0.75rem' }}>{plan.name}</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.25rem', marginBottom: '0.75rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.1rem', marginBottom: '0.2rem' }}>₹</span>
                <span className="font-display" style={{ fontSize: '3rem', color: '#fff', lineHeight: 1 }}>{plan.price}</span>
                <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>{plan.period}</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem', marginBottom: '1.5rem' }}>{plan.desc}</p>
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '1.5rem' }} />
              <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.9rem' }}>
                    <div style={{ width: '0.9rem', height: '0.9rem', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '0.1rem', color: '#D4AF37' }}>
                      <FiCheck size={10} />
                    </div>
                    <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem' }}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => document.getElementById('trial')?.scrollIntoView({ behavior: 'smooth' })}
                className={plan.popular ? 'btn-gold' : 'btn-outline-gold'}
                style={{ width: '100%', padding: '1rem', display: 'block' }}
              >
                {plan.popular ? <span>Join Annual</span> : `Join ${plan.name}`}
              </button>
            </motion.div>
          ))}
        </div>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }} style={{ textAlign: 'center', color: 'rgba(255,255,255,0.15)', fontSize: '0.72rem', marginTop: '3rem' }}>
          All prices include GST · No hidden charges · Cancel anytime
        </motion.p>
      </div>
    </section>
  );
}
