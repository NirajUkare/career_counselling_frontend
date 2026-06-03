import { Users, Award, BookOpen, Calendar, Target, CheckCircle2, Star, Play, ExternalLink, ArrowRight } from 'lucide-react';
import { SectionHeading, FadeIn, AnimatedCounter } from '../components/ui';
import { Link } from 'react-router-dom';

const stats = [
  { value: 8, suffix: '+', label: 'Years of Experience' },
  { value: 500, suffix: '+', label: 'Students Guided' },
  { value: 6, suffix: '+', label: 'Admission Cycles' },
  { value: 95, suffix: '%', label: 'Success Rate' },
];

const expertise = ['MHT-CET Counselling', 'JEE Main Admissions', 'CAP Round Strategy', 'ACAP Guidance', 'Branch Selection', 'Career Planning', 'College Shortlisting', 'Option Form Strategy'];

const methodology = [
  { step: 1, title: 'Deep Understanding', desc: 'We start by understanding your complete profile — rank, interests, family background, and career aspirations.' },
  { step: 2, title: 'Data-Driven Analysis', desc: 'Using historical cutoff data, placement statistics, and market trends to create evidence-based recommendations.' },
  { step: 3, title: 'Personalized Strategy', desc: 'No two students are the same. Every recommendation is tailored to your unique situation and goals.' },
  { step: 4, title: 'End-to-End Support', desc: 'From first consultation to final admission confirmation, we are with you at every step.' },
];

const philosophy = [
  'Students first — every recommendation prioritizes the student\'s long-term career, not short-term convenience.',
  'Transparency — we share the honest reality about colleges, branches, and placement data.',
  'No college tie-ups — our recommendations are unbiased and based purely on merit and fit.',
  'Empowering decisions — we educate students and parents to make informed choices, not dependent ones.',
];

const videoTestimonials = [
  { name: 'Aarav D.', college: 'COEP Pune', quote: 'The CAP strategy was a game-changer!' },
  { name: 'Sneha P.', college: 'VJTI Mumbai', quote: 'Best investment for my career.' },
  { name: 'Rohan K.', college: 'PICT Pune', quote: 'Honest and unbiased guidance.' },
];

export default function MeetMentor() {
  return (
    <>
      {/* Hero Profile */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500/20 border border-accent-500/30 rounded-full text-sm text-accent-300 mb-6">
                <Award className="w-4 h-4" /> Trusted by 500+ Families
              </div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Meet Your Mentor</h1>
              <p className="text-navy-200 text-lg mb-6 leading-relaxed">
                With 8+ years of experience in engineering admissions counselling, I've helped 500+ students navigate the complex world of MHT-CET, JEE Main, and CAP admissions. My mission is to ensure every student makes an informed, confident decision about their engineering future.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {expertise.map((e) => (
                  <span key={e} className="px-3 py-1.5 bg-navy-700 rounded-lg text-xs font-medium text-navy-200">{e}</span>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl font-semibold hover:from-accent-600 hover:to-accent-700 transition-all">
                  Book a Session <ArrowRight className="w-5 h-5" />
                </Link>
                <a href="#" className="inline-flex items-center gap-2 px-4 py-3.5 text-navy-200 hover:text-white transition-colors text-sm font-medium">
                  <ExternalLink className="w-5 h-5" /> LinkedIn Profile
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={0.2} direction="right">
              <div className="relative">
                <div className="w-72 h-80 md:w-80 md:h-96 bg-gradient-to-br from-navy-600 to-navy-700 rounded-3xl mx-auto flex items-center justify-center overflow-hidden border-4 border-navy-600 shadow-2xl">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-navy-300 text-sm">Professional Photo</p>
                  </div>
                </div>
                {/* Floating stats */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 text-center">
                  <p className="text-2xl font-heading font-bold text-navy-900">4.9<Star className="w-4 h-4 text-yellow-400 fill-yellow-400 inline ml-1" /></p>
                  <p className="text-xs text-navy-500">Average Rating</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-navy-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-heading font-bold text-navy-900">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <p className="text-sm text-navy-500 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Why Students Trust Me" subtitle="Building trust through transparency, expertise, and genuine care" />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {philosophy.map((p, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                  <p className="text-navy-600 leading-relaxed">{p}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="My Counselling Methodology" subtitle="A structured, proven approach that delivers results" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {methodology.map((m, i) => (
              <FadeIn key={m.step} delay={i * 0.1}>
                <div className="bg-white rounded-2xl shadow-premium border border-navy-100 p-6 text-center card-hover">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">{m.step}</div>
                  <h4 className="font-heading font-semibold text-navy-800 mb-2">{m.title}</h4>
                  <p className="text-sm text-navy-500">{m.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Video Testimonials" subtitle="Hear directly from students about their experience" />
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {videoTestimonials.map((v, i) => (
              <FadeIn key={v.name} delay={i * 0.1}>
                <div className="bg-navy-900 rounded-2xl overflow-hidden shadow-xl card-hover group cursor-pointer">
                  <div className="aspect-video flex items-center justify-center relative">
                    <div className="w-16 h-16 rounded-full bg-accent-500/80 flex items-center justify-center group-hover:bg-accent-500 group-hover:scale-110 transition-all">
                      <Play className="w-7 h-7 text-white ml-1" />
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-white font-heading font-semibold">{v.name}</p>
                    <p className="text-sm text-navy-300">{v.college}</p>
                    <p className="text-xs text-accent-400 mt-1 italic">"{v.quote}"</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <FadeIn>
            <h2 className="text-3xl font-heading font-bold mb-4">Let's Plan Your Engineering Future Together</h2>
            <p className="text-white/90 mb-8 text-lg">Book a free consultation and let me help you make the best admission decision.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-accent-600 rounded-2xl font-bold text-lg hover:bg-navy-50 transition-all shadow-lg">
              Book Free Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
