import { Wallet, TrendingUp, GraduationCap, Award, Home, CreditCard, Briefcase, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SectionHeading, FadeIn, FAQAccordion } from '../components/ui';
import { faqs } from '../data/content';
import { Link } from 'react-router-dom';

const focusAreas = [
  { title: 'Fee Planning', desc: 'Understand complete fee structures across government and private colleges with hidden cost analysis', icon: Wallet, color: 'from-blue-500 to-blue-600' },
  { title: 'ROI Analysis', desc: 'Compare return on investment across colleges based on placement data and fee structures', icon: TrendingUp, color: 'from-green-500 to-green-600' },
  { title: 'Placement Expectations', desc: 'Realistic placement scenarios based on college, branch, and current market trends', icon: Briefcase, color: 'from-purple-500 to-purple-600' },
  { title: 'Scholarship Information', desc: 'Complete guide to merit-based, need-based, and government scholarship schemes', icon: Award, color: 'from-orange-500 to-orange-600' },
  { title: 'Hostel & Living Expenses', desc: 'Monthly expense breakdown for different cities — Pune, Mumbai, Nagpur', icon: Home, color: 'from-pink-500 to-pink-600' },
  { title: 'Education Loan Guidance', desc: 'Bank loan options, interest rates, repayment terms, and application process simplified', icon: CreditCard, color: 'from-teal-500 to-teal-600' },
  { title: 'Career Stability', desc: 'Long-term career prospects and job security analysis for each engineering branch', icon: Shield, color: 'from-indigo-500 to-indigo-600' },
];

const feeData = [
  { category: 'Tuition Fees (per year)', govt: '₹50K - ₹1.2L', private: '₹1.5L - ₹4L' },
  { category: 'Hostel & Mess', govt: '₹40K - ₹80K', private: '₹80K - ₹1.5L' },
  { category: 'Total 4-Year Cost', govt: '₹3.5L - ₹8L', private: '₹9L - ₹22L' },
  { category: 'Average Placement', govt: '₹6 - ₹12 LPA', private: '₹4 - ₹9 LPA' },
  { category: 'ROI Period', govt: '1 - 2 Years', private: '2 - 4 Years' },
  { category: 'Scholarship Availability', govt: 'High', private: 'Moderate' },
];

export default function Parents() {
  const parentFaqs = faqs.filter(f => f.category === 'parent');

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">A Guide for Parents</h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">We understand your concerns. Get clarity on fees, placements, career prospects, and make the best financial decision for your child's future.</p>
          </FadeIn>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What Parents Need to Know" subtitle="Key areas we help parents understand for informed decision-making" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((area, i) => (
              <FadeIn key={area.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl shadow-premium border border-navy-100 p-6 card-hover group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${area.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <area.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy-800 mb-2">{area.title}</h3>
                  <p className="text-sm text-navy-500 leading-relaxed">{area.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Comparison */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Fee Comparison: Government vs Private" subtitle="A transparent look at costs and returns to help you plan better" />
          <FadeIn>
            <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-premium border border-navy-100 overflow-hidden">
              <div className="grid grid-cols-3 bg-navy-800 text-white text-sm font-heading font-semibold">
                <div className="p-4">Category</div>
                <div className="p-4 text-center bg-green-600">Government</div>
                <div className="p-4 text-center bg-accent-500">Private</div>
              </div>
              {feeData.map((row, i) => (
                <div key={row.category} className={`grid grid-cols-3 text-sm ${i % 2 ? 'bg-navy-50/50' : 'bg-white'} border-b border-navy-100 last:border-0`}>
                  <div className="p-4 font-medium text-navy-800">{row.category}</div>
                  <div className="p-4 text-center text-navy-600">{row.govt}</div>
                  <div className="p-4 text-center text-navy-600">{row.private}</div>
                </div>
              ))}
            </div>
          </FadeIn>
          <div className="text-center mt-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">
              <CheckCircle2 className="w-4 h-4" /> Government colleges typically offer 3x better ROI compared to private colleges
            </div>
          </div>
        </div>
      </section>

      {/* Parent FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Parent FAQs" subtitle="Common concerns from parents about engineering admissions" />
          <FAQAccordion items={parentFaqs} />
          <div className="text-center mt-10">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl font-semibold hover:from-accent-600 hover:to-accent-700 transition-all shadow-md">
              Schedule a Parent Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
