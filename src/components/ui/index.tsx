import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, ChevronDown, Check, Download, Send } from 'lucide-react';
import { type Testimonial } from '../../data/testimonials';

/* ── Section Heading ─────────────────────────────── */
export function SectionHeading({ title, subtitle, center = true, light = false }: {
  title: string; subtitle?: string; center?: boolean; light?: boolean;
}) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      <h2 className={`text-3xl md:text-4xl font-heading font-bold mb-3 ${light ? 'text-white' : 'text-navy-900'}`}>{title}</h2>
      {subtitle && <p className={`text-lg max-w-2xl ${center ? 'mx-auto' : ''} ${light ? 'text-navy-200' : 'text-navy-500'}`}>{subtitle}</p>}
    </div>
  );
}

/* ── Animated Counter ────────────────────────────── */
export function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2 }: {
  end: number; suffix?: string; prefix?: string; duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

/* ── Fade-in wrapper ─────────────────────────────── */
export function FadeIn({ children, delay = 0, direction = 'up', className = '' }: {
  children: React.ReactNode; delay?: number; direction?: 'up' | 'down' | 'left' | 'right'; className?: string;
}) {
  const dirs = { up: { y: 30 }, down: { y: -30 }, left: { x: 30 }, right: { x: -30 } };
  return (
    <motion.div initial={{ opacity: 0, ...dirs[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>
      {children}
    </motion.div>
  );
}

/* ── Testimonial Carousel ────────────────────────── */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % items.length), 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  const item = items[current];
  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="bg-white rounded-3xl shadow-premium p-8 md:p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
          {item.avatar}
        </div>
        <div className="flex justify-center gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-4 h-4 ${i < item.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
          ))}
        </div>
        <p className="text-navy-700 text-lg leading-relaxed mb-6 italic">"{item.feedback}"</p>
        <p className="font-heading font-bold text-navy-900">{item.name}</p>
        <p className="text-sm text-accent-500 font-medium">{item.college}</p>
        <p className="text-xs text-navy-400">{item.branch} {item.percentile ? `• ${item.percentile}` : ''} • {item.year}</p>
      </div>
      <div className="flex items-center justify-center gap-4 mt-6">
        <button onClick={() => setCurrent((c) => (c - 1 + items.length) % items.length)}
          className="w-10 h-10 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center text-navy-700 hover:text-accent-500 transition-all">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-accent-500 w-8' : 'bg-navy-200 hover:bg-navy-300'}`} />
          ))}
        </div>
        <button onClick={() => setCurrent((c) => (c + 1) % items.length)}
          className="w-10 h-10 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center text-navy-700 hover:text-accent-500 transition-all">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

/* ── FAQ Accordion ───────────────────────────────── */
export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {items.map((item, i) => (
        <div key={i} className="bg-white rounded-2xl shadow-sm border border-navy-100 overflow-hidden">
          <button onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-navy-50/50 transition-colors">
            <span className="font-heading font-semibold text-navy-800 pr-4">{item.question}</span>
            <ChevronDown className={`w-5 h-5 text-navy-400 shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-96 pb-5' : 'max-h-0'}`}>
            <p className="px-6 text-navy-600 leading-relaxed">{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Pricing Card ────────────────────────────────── */
export function PricingCard({ pkg }: { pkg: { name: string; price: string; originalPrice: string; description: string; features: string[]; highlighted: boolean; badge?: string } }) {
  return (
    <div className={`rounded-3xl p-8 relative ${pkg.highlighted ? 'bg-gradient-to-b from-navy-800 to-navy-900 text-white pricing-glow scale-105' : 'bg-white shadow-premium border border-navy-100'} card-hover`}>
      {pkg.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs font-bold rounded-full shadow-lg">{pkg.badge}</span>
      )}
      <h3 className="font-heading font-bold text-xl mb-2">{pkg.name}</h3>
      <p className={`text-sm mb-6 ${pkg.highlighted ? 'text-navy-200' : 'text-navy-500'}`}>{pkg.description}</p>
      <div className="mb-6">
        <span className="text-4xl font-heading font-bold">{pkg.price}</span>
        <span className={`text-sm line-through ml-2 ${pkg.highlighted ? 'text-navy-400' : 'text-navy-400'}`}>{pkg.originalPrice}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {pkg.features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.highlighted ? 'text-accent-400' : 'text-green-500'}`} />
            <span className={pkg.highlighted ? 'text-navy-100' : 'text-navy-600'}>{f}</span>
          </li>
        ))}
      </ul>
      <button className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
        pkg.highlighted
          ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:from-accent-600 hover:to-accent-700 shadow-lg'
          : 'bg-navy-800 text-white hover:bg-navy-900'
      }`}>
        Get Started
      </button>
    </div>
  );
}

/* ── Lead Form ───────────────────────────────────── */
export function LeadForm({ compact = false }: { compact?: boolean }) {
  return (
    <form className={`${compact ? 'flex flex-col sm:flex-row gap-3' : 'space-y-4'}`} onSubmit={(e) => e.preventDefault()}>
      {!compact && <h3 className="font-heading font-bold text-xl text-navy-900 mb-2">Get Free Guidance</h3>}
      <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none text-sm transition-all" />
      <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none text-sm transition-all" />
      <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none text-sm transition-all" />
      <button type="submit" className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:from-accent-600 hover:to-accent-700 transition-all shadow-md hover:shadow-lg">
        <Send className="w-4 h-4" /> Submit
      </button>
    </form>
  );
}

/* ── Resource Card ───────────────────────────────── */
export function ResourceCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl shadow-premium border border-navy-100 p-6 card-hover group cursor-pointer">
      <div className="w-12 h-12 rounded-xl bg-accent-50 flex items-center justify-center text-accent-500 mb-4 group-hover:bg-accent-500 group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <h4 className="font-heading font-semibold text-navy-800 mb-2">{title}</h4>
      <p className="text-sm text-navy-500 mb-4">{description}</p>
      <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-500 group-hover:gap-2 transition-all">
        <Download className="w-4 h-4" /> Download Free
      </span>
    </div>
  );
}
