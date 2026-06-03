import { Link } from 'react-router-dom';
import { Users, Target, BarChart3, BookOpen, Compass, Award, ArrowRight, TrendingUp, BrainCircuit, GraduationCap, FileText, ClipboardCheck, CalendarCheck, UserCheck, Search, CheckCircle2, Building, Lightbulb, Sparkles } from 'lucide-react';
import { SectionHeading, AnimatedCounter, FadeIn, TestimonialCarousel, LeadForm, ResourceCard } from '../components/ui';
import { testimonials } from '../data/testimonials';

const trustStats = [
  { value: 500, suffix: '+', label: 'Students Guided', icon: Users },
  { value: 95, suffix: '%', label: 'Satisfaction Rate', icon: Award },
  { value: 6, suffix: '+', label: 'Admission Cycles', icon: TrendingUp },
  { value: 100, suffix: '%', label: 'Personalized', icon: Target },
];

const services = [
  { title: 'Personalized Guidance', desc: 'One-on-one sessions tailored to your rank, interests, and career aspirations', icon: Compass, color: 'from-blue-500 to-blue-600' },
  { title: 'Branch Selection Support', desc: 'Data-driven analysis to find the perfect engineering branch for your future', icon: BrainCircuit, color: 'from-purple-500 to-purple-600' },
  { title: 'CAP Round Strategy', desc: 'Expert option form strategy to maximize your chances in every CAP round', icon: Target, color: 'from-orange-500 to-orange-600' },
  { title: 'College Comparison', desc: 'Detailed side-by-side comparison of colleges on placements, fees & culture', icon: BarChart3, color: 'from-green-500 to-green-600' },
  { title: 'Admission Planning', desc: 'Complete timeline management from results to final admission confirmation', icon: CalendarCheck, color: 'from-pink-500 to-pink-600' },
  { title: 'Parent Consultation', desc: 'Dedicated sessions addressing fee planning, ROI, and career stability concerns', icon: UserCheck, color: 'from-teal-500 to-teal-600' },
];

const timeline = [
  { step: 1, title: 'Profile Evaluation', desc: 'Analyze your percentile, category, preferences & career goals' },
  { step: 2, title: 'Rank Analysis', desc: 'Map your rank to realistic college & branch possibilities' },
  { step: 3, title: 'College Shortlisting', desc: 'Create a strategic list of 20-40 colleges matching your profile' },
  { step: 4, title: 'Branch Suitability', desc: 'Assess which branch aligns with your aptitude & market demand' },
  { step: 5, title: 'CAP Strategy Planning', desc: 'Design the optimal option form order for maximum results' },
  { step: 6, title: 'Admission Assistance', desc: 'Live support during CAP rounds, document verification & ACAP' },
  { step: 7, title: 'Final Decision Support', desc: 'Freeze vs betterment analysis and final admission confirmation' },
];

const contentCards = [
  { title: 'Top Engineering Colleges This Year', tag: 'Colleges', color: 'bg-blue-500' },
  { title: 'CAP Round Strategy Guide', tag: 'Strategy', color: 'bg-orange-500' },
  { title: 'Branch Selection Mistakes Students Make', tag: 'Guidance', color: 'bg-red-500' },
  { title: 'CSE vs AI & DS vs IT — Which to Choose?', tag: 'Comparison', color: 'bg-purple-500' },
  { title: 'Future Engineering Trends 2025-2030', tag: 'Trends', color: 'bg-green-500' },
];

const resources = [
  { title: 'CAP Round Handbook', desc: 'Complete guide to navigating CAP rounds successfully', icon: <BookOpen className="w-6 h-6" /> },
  { title: 'College Selection Guide', desc: 'How to evaluate and shortlist the right colleges', icon: <Building className="w-6 h-6" /> },
  { title: 'Branch Selection Guide', desc: 'Comprehensive branch comparison with career prospects', icon: <Lightbulb className="w-6 h-6" /> },
  { title: 'Admission Timeline Checklist', desc: 'Never miss a deadline with our step-by-step checklist', icon: <ClipboardCheck className="w-6 h-6" /> },
];

export default function Home() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-navy-50/30 to-accent-50/20 pt-8 pb-20">
        {/* Floating shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-200/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-navy-200/20 rounded-full blur-3xl animate-float-delayed" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            {/* Left */}
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-50 border border-accent-200 rounded-full text-sm font-medium text-accent-600 mb-6">
                <Sparkles className="w-4 h-4" /> MHT-CET & JEE Main 2025 Admissions Open
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-navy-900 leading-tight mb-6">
                Confused About{' '}
                <span className="gradient-text">Engineering Admissions?</span>
              </h1>
              <p className="text-lg text-navy-600 leading-relaxed mb-8 max-w-xl">
                Get personalized guidance for branch selection, college shortlisting, CAP rounds, ACAP admissions, counselling strategy and career planning.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-2xl font-semibold text-base shadow-lg hover:shadow-xl hover:from-accent-600 hover:to-accent-700 transition-all duration-200">
                  Book Free Consultation <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/packages" className="inline-flex items-center gap-2 px-7 py-4 bg-white text-navy-800 rounded-2xl font-semibold text-base shadow-md hover:shadow-lg border border-navy-200 hover:border-accent-300 transition-all duration-200">
                  Explore Packages
                </Link>
              </div>
              {/* Trust Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {trustStats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-2xl md:text-3xl font-heading font-bold text-navy-900">
                      <AnimatedCounter end={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-xs text-navy-500 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Right — Dashboard Mock */}
            <FadeIn delay={0.2} direction="right">
              <div className="relative hidden lg:block">
                <div className="bg-white rounded-3xl shadow-xl border border-navy-100 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="ml-2 text-xs text-navy-400 font-medium">NextStep Dashboard</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { title: 'Rank Analysis', icon: BarChart3, val: '94.2 %ile', sub: 'MHT-CET Score', clr: 'from-blue-500 to-blue-600' },
                      { title: 'College Prediction', icon: Search, val: '12 Matches', sub: 'Based on your rank', clr: 'from-green-500 to-green-600' },
                      { title: 'CAP Guidance', icon: Target, val: 'Round 1', sub: 'Strategy Ready', clr: 'from-orange-500 to-orange-600' },
                      { title: 'Career Planning', icon: TrendingUp, val: 'AI & DS', sub: 'Best Fit Branch', clr: 'from-purple-500 to-purple-600' },
                    ].map((c) => (
                      <div key={c.title} className="bg-navy-50/50 rounded-2xl p-4 border border-navy-100">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.clr} flex items-center justify-center text-white mb-3`}>
                          <c.icon className="w-5 h-5" />
                        </div>
                        <p className="text-xs text-navy-500 font-medium">{c.title}</p>
                        <p className="text-lg font-heading font-bold text-navy-900">{c.val}</p>
                        <p className="text-xs text-navy-400">{c.sub}</p>
                      </div>
                    ))}
                  </div>
                  {/* Animated progress */}
                  <div className="mt-4 bg-navy-50/50 rounded-2xl p-4 border border-navy-100">
                    <div className="flex justify-between text-xs text-navy-500 mb-2"><span>Admission Progress</span><span>65%</span></div>
                    <div className="w-full h-2 bg-navy-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-accent-500 to-accent-400 rounded-full" style={{ width: '65%' }} />
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-4 border border-navy-100 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-900">Admission Confirmed!</p>
                      <p className="text-xs text-navy-400">COEP — Computer Eng.</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ─── CONTENT FEED ─────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Latest Insights & Guides" subtitle="Stay updated with expert advice on engineering admissions" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contentCards.map((card, i) => (
              <FadeIn key={card.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl shadow-premium border border-navy-100 overflow-hidden card-hover group cursor-pointer">
                  <div className={`h-40 ${card.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute bottom-3 left-3">
                      <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-semibold text-navy-800">{card.tag}</span>
                    </div>
                    <GraduationCap className="absolute top-4 right-4 w-12 h-12 text-white/20" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-semibold text-navy-800 group-hover:text-accent-500 transition-colors mb-3">{card.title}</h3>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-500 group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────────── */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="How We Help You Succeed" subtitle="Comprehensive support at every step of your engineering admission journey" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl shadow-premium border border-navy-100 p-6 card-hover group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <s.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy-800 mb-2">{s.title}</h3>
                  <p className="text-sm text-navy-500 leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TIMELINE ─────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Your Admission Journey" subtitle="A proven 7-step process that has guided 500+ students to their dream colleges" />
          <div className="max-w-3xl mx-auto">
            {timeline.map((t, i) => (
              <FadeIn key={t.step} delay={i * 0.08}>
                <div className="flex gap-6 mb-8 last:mb-0 group">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:scale-110 transition-transform">
                      {t.step}
                    </div>
                    {i < timeline.length - 1 && <div className="w-0.5 h-full bg-navy-200 mt-2" />}
                  </div>
                  <div className="pb-8">
                    <h4 className="font-heading font-semibold text-navy-800 mb-1">{t.title}</h4>
                    <p className="text-sm text-navy-500">{t.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-navy-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What Our Students Say" subtitle="Real stories from students and parents who trusted NextStep" />
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      {/* ─── RESOURCES ────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Free Resources" subtitle="Download helpful guides to prepare for your admission journey" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((r, i) => (
              <FadeIn key={r.title} delay={i * 0.1}>
                <ResourceCard {...r} description={r.desc} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LEAD FORM ────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-navy-800 to-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Ready to Make the Right Choice?
              </h2>
              <p className="text-navy-200 text-lg mb-6">
                Share your details and our expert counsellor will reach out with personalized guidance for your engineering admission.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {['AD', 'SP', 'RK', 'PS'].map((a, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white text-xs font-bold border-2 border-navy-800">
                      {a}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-navy-300">Join 500+ students who made the right choice</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <LeadForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
