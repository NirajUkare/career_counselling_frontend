import { FileText, CreditCard, Award, Home, Users, Shield, BadgeCheck, ChevronRight, BookOpen, Clock, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SectionHeading, FadeIn, FAQAccordion } from '../components/ui';
import { faqs } from '../data/content';
import { branches } from '../data/branches';
import { Link } from 'react-router-dom';

const roadmap = [
  { title: 'MHT-CET / JEE Main Exam', desc: 'Appear for entrance exams and await results', icon: BookOpen },
  { title: 'Result Declaration', desc: 'Check your percentile and analyze your rank position', icon: Award },
  { title: 'Profile Building', desc: 'Gather documents, verify eligibility, and register for counselling', icon: Users },
  { title: 'CAP Registration', desc: 'Complete online CAP registration with all required documents', icon: FileText },
  { title: 'Option Form Filling', desc: 'Strategically fill your preferred colleges and branches', icon: CheckCircle2 },
  { title: 'CAP Rounds 1-3', desc: 'Attend allotment rounds, accept/reject/freeze seats', icon: Clock },
  { title: 'Final Admission', desc: 'Confirm admission, pay fees, and start your engineering journey', icon: MapPin },
];

const documents = [
  { name: 'CET Scorecard', desc: 'MHT-CET score card with percentile', icon: FileText, color: 'from-blue-500 to-blue-600' },
  { name: 'JEE Scorecard', desc: 'JEE Main score (if applicable)', icon: FileText, color: 'from-indigo-500 to-indigo-600' },
  { name: 'SSC Marksheet', desc: 'Class 10th mark statement', icon: CreditCard, color: 'from-green-500 to-green-600' },
  { name: 'HSC Marksheet', desc: 'Class 12th mark statement', icon: CreditCard, color: 'from-teal-500 to-teal-600' },
  { name: 'Domicile Certificate', desc: 'Maharashtra domicile proof', icon: Home, color: 'from-orange-500 to-orange-600' },
  { name: 'Category Certificate', desc: 'Caste/category certificate if applicable', icon: BadgeCheck, color: 'from-purple-500 to-purple-600' },
  { name: 'Income Certificate', desc: 'For fee concession eligibility', icon: CreditCard, color: 'from-pink-500 to-pink-600' },
  { name: 'Aadhaar Card', desc: 'Government-issued identity proof', icon: Shield, color: 'from-cyan-500 to-cyan-600' },
];

export default function Students() {
  const studentFaqs = faqs.filter(f => f.category === 'branch' || f.category === 'admission' || f.category === 'cap');

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Your Engineering Admission Guide</h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">Everything you need to know about MHT-CET, JEE Main admissions, CAP rounds, branch selection, and more.</p>
          </FadeIn>
        </div>
      </section>

      {/* Admission Roadmap */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Engineering Admission Roadmap" subtitle="Follow this step-by-step process for a smooth admission experience" />
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {roadmap.map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.08}>
                  <div className="flex items-start gap-4 bg-white rounded-2xl shadow-premium border border-navy-100 p-5 card-hover">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-navy-800 mb-1">{item.title}</h4>
                      <p className="text-sm text-navy-500">{item.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Branch Explorer */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Branch Explorer" subtitle="Quick overview of popular engineering branches" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {branches.slice(0, 6).map((b, i) => (
              <FadeIn key={b.id} delay={i * 0.08}>
                <div className="bg-white rounded-2xl shadow-premium border border-navy-100 p-6 card-hover group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold mb-3" style={{ background: b.color }}>
                    {b.shortName.substring(0, 2)}
                  </div>
                  <h4 className="font-heading font-semibold text-navy-800 mb-1">{b.name}</h4>
                  <p className="text-xs text-navy-400 mb-3">{b.salaryRange}</p>
                  <p className="text-sm text-navy-500 line-clamp-2 mb-3">{b.overview}</p>
                  <Link to="/colleges" className="text-sm font-medium text-accent-500 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Explore <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/colleges" className="inline-flex items-center gap-2 px-6 py-3 bg-navy-800 text-white rounded-xl font-semibold text-sm hover:bg-navy-900 transition-colors">
              View All Branches <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CAP Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="CAP Process Explained" subtitle="Understand the Centralized Admission Process step by step" />
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 md:p-12 text-white">
            {['Registration & Document Upload', 'Document Verification at FC', 'Merit List Publication', 'Option Form Filling', 'CAP Round 1 Allotment', 'CAP Round 2 Allotment', 'CAP Round 3 Allotment', 'Betterment Round', 'Freeze / Accept / Reject'].map((step, i) => (
              <div key={step} className="flex items-center gap-4 mb-4 last:mb-0">
                <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center text-white text-sm font-bold shrink-0">{i + 1}</div>
                <div className="flex-1 text-sm font-medium">{step}</div>
                {i < 8 && <ChevronRight className="w-4 h-4 text-navy-400 rotate-90 md:rotate-0" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Documents Required" subtitle="Keep these documents ready for a hassle-free admission process" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {documents.map((doc, i) => (
              <FadeIn key={doc.name} delay={i * 0.06}>
                <div className="bg-white rounded-2xl shadow-premium border border-navy-100 p-5 card-hover text-center">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${doc.color} flex items-center justify-center text-white mx-auto mb-3`}>
                    <doc.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-semibold text-navy-800 text-sm mb-1">{doc.name}</h4>
                  <p className="text-xs text-navy-500">{doc.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Frequently Asked Questions" subtitle="Common questions from engineering aspirants" />
          <FAQAccordion items={studentFaqs.slice(0, 6)} />
        </div>
      </section>
    </>
  );
}
