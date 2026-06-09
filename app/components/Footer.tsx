'use client';
import { FiInstagram, FiTwitter, FiFacebook, FiYoutube } from 'react-icons/fi';

const quickLinks = ['About Us', 'Programs', 'Trainers', 'Pricing', 'Gallery', 'Contact'];
const programs = ['Weight Training', 'CrossFit', 'Personal Training', 'Yoga & Wellness', 'Nutrition Coaching', 'Group Classes'];

export default function Footer() {
  const scrollTo = (section: string) => {
    const id = section.toLowerCase().replace(/\s/g, '-').replace(/&/g, '').replace(/--/g, '-');
    const map: Record<string, string> = {
      'about-us': '#about',
      programs: '#services',
      trainers: '#trainers',
      pricing: '#pricing',
      gallery: '#gallery',
      contact: '#contact',
    };
    const el = document.querySelector(map[id] || `#${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface border-t border-white/5">
      {/* Top CTA band */}
      <div className="border-b border-gold/20 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-3xl text-white tracking-wider mb-1">READY TO TRANSFORM?</h3>
            <p className="text-white/30 text-sm">Start your journey today. First session is on us.</p>
          </div>
          <button
            onClick={() => document.querySelector('#trial')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gold px-10 py-4 rounded-sm whitespace-nowrap"
          >
            <span>CLAIM FREE TRIAL</span>
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 border border-gold flex items-center justify-center">
                <span className="font-display text-gold text-lg">A</span>
              </div>
              <div>
                <span className="font-display text-white text-xl tracking-widest">APEX</span>
                <span className="block text-gold text-[8px] tracking-[0.4em] uppercase -mt-1">Elite Fitness</span>
              </div>
            </div>
            <p className="text-white/20 text-xs leading-relaxed mb-6 max-w-48">
              Raipur&apos;s premier fitness destination since 2014. Where champions are forged.
            </p>
            <div className="flex gap-3">
              {[FiInstagram, FiFacebook, FiTwitter, FiYoutube].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/30 hover:border-gold/40 hover:text-gold transition-all duration-200"
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-white/30 font-medium mb-5">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-white/40 text-sm hover:text-gold transition-colors duration-200 hover-underline-gold"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-white/30 font-medium mb-5">Programs</h4>
            <ul className="space-y-3">
              {programs.map((p) => (
                <li key={p}>
                  <span className="text-white/30 text-sm">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-white/30 font-medium mb-5">Contact</h4>
            <div className="space-y-3 text-sm text-white/30">
              <p>GE Road, Raipur</p>
              <p>CG — 492001</p>
              <a href="tel:+919876543210" className="block hover:text-gold transition-colors">+91 98765 43210</a>
              <a href="mailto:hello@apexgym.in" className="block hover:text-gold transition-colors">hello@apexgym.in</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Apex Gym. All rights reserved.
          </p>
          <p className="text-white/10 text-xs">
            Crafted with precision for elite performance.
          </p>
        </div>
      </div>
    </footer>
  );
}
