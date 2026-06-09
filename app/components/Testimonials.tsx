'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testi = [
  { name: 'Ananya Krishnan', role: 'Software Engineer', text: 'The trainers at Apex are on a completely different level. Rohit designed a CrossFit program that got me in the best shape of my life within 4 months. The facilities are immaculate.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  { name: 'Deepak Verma', role: 'Business Owner', text: 'As someone who tried multiple gyms over 10 years, Apex is in a category of its own. The 24/7 access and personalized nutrition coaching made all the difference.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { name: 'Meera Kapoor', role: 'Doctor', text: "Priya's yoga and wellness program transformed not just my body but my mindset. The holistic approach here is something you simply can't find elsewhere in Raipur.", img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80' },
  { name: 'Sanjay Tiwari', role: 'Architect', text: "Lost 18kg in 5 months with Arjun's strength program. The science-backed approach is what sets Apex apart. Every session is purposeful and results-driven.", img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
  { name: 'Pooja Nair', role: 'Entrepreneur', text: 'The group classes are incredibly energetic and the equipment is always well-maintained. The quarterly plan offers incredible value for what you get.', img: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&q=80' },
  { name: 'Kartik Shah', role: 'Filmmaker', text: "Joined for the free trial and never left. The community here is unlike any gym I've been to. Trainers remember your name and your goals. Worth every rupee.", img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <section ref={ref} style={{ background: '#0A0A0A', padding: '7rem 0', position: 'relative' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
            <span className="section-label">Member Love</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em' }}>
            WHAT THEY<br /><span className="text-gold-gradient">SAY</span>
          </h2>
        </motion.div>
        <div style={{ columns: 3, gap: '1.5rem' }}>
          {testi.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 }}
              style={{ breakInside: 'avoid', background: '#111111', border: '1px solid rgba(255,255,255,0.06)', padding: '1.75rem', marginBottom: '1.5rem' }}
            >
              <div style={{ color: '#D4AF37', fontSize: '0.75rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>★★★★★</div>
              <blockquote className="font-serif" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', fontSize: '0.9rem', lineHeight: 1.75, margin: '0 0 1.25rem' }}>
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <img src={t.img} alt={t.name} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 500 }}>{t.name}</div>
                  <div style={{ color: 'rgba(255,255,255,0.28)', fontSize: '0.72rem' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
