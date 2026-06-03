import { CheckCircle2, AlertTriangle, Clock, ArrowDown, Info, ArrowRight } from 'lucide-react';
import { SectionHeading, FadeIn, FAQAccordion } from '../components/ui';
import { faqs } from '../data/content';
import { Link } from 'react-router-dom';

const capSteps = [
  { title: 'Registration', desc: 'Create your CAP account, upload documents, and pay the registration fee online.' },
  { title: 'Verification', desc: 'Visit the Facilitation Centre (FC) for document verification and eligibility confirmation.' },
  { title: 'Merit List', desc: 'Check provisional and final merit lists based on your MHT-CET/JEE Main score.' },
  { title: 'Option Form', desc: 'Fill and submit your college-branch preference list strategically (this is the most critical step).' },
  { title: 'Round 1', desc: 'First allotment based on merit and preferences. Accept, Reject, or Float to the next round.' },
  { title: 'Round 2', desc: 'Second allotment with updated vacancies. You may get upgraded based on your choices.' },
  { title: 'Round 3', desc: 'Final regular round. Last chance to secure or upgrade your allotment.' },
  { title: 'Betterment', desc: 'Only for confirmed students who want to upgrade to a better college/branch.' },
  { title: 'Freeze', desc: 'Freeze your final allotment, pay the admission fee, and confirm your seat.' },
];

const acapDetails = [
  { title: 'What is ACAP?', content: 'ACAP (Against CAP) is a parallel admission process where colleges directly admit students to seats not filled through CAP rounds. It gives students additional options beyond the centralized process.', icon: Info, color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { title: 'Who Should Apply?', content: 'Students who did not get their preferred college in CAP rounds, those with lower percentiles who want good private college options, or those who missed CAP deadlines.', icon: CheckCircle2, color: 'bg-green-50 text-green-600 border-green-200' },
  { title: 'Benefits', content: 'Direct admission without CAP competition. More negotiation room on fees. Faster admission process. Good options in top private colleges. Some colleges offer fee concessions.', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  { title: 'Risks', content: 'Fees are typically higher than CAP allotment. Seat quality may vary. Less transparency in the process. Need to verify college accreditation carefully. Some seats may be from non-preferred branches.', icon: AlertTriangle, color: 'bg-orange-50 text-orange-600 border-orange-200' },
  { title: 'Important Timelines', content: 'ACAP typically starts after CAP Round 2 (September) and runs until October. Early applications get better options. Final ACAP deadline is usually mid-October. Document submission is required within 48 hours of admission.', icon: Clock, color: 'bg-purple-50 text-purple-600 border-purple-200' },
];

export default function CAPGuidance() {
  const capFaqs = faqs.filter(f => f.category === 'cap');

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">CAP & ACAP Guidance</h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">Navigate the Centralized Admission Process and Against-CAP admissions with expert strategy and step-by-step guidance.</p>
          </FadeIn>
        </div>
      </section>

      {/* CAP Flow */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="CAP Round Flow" subtitle="The complete centralized admission process visualized step by step" />
          <div className="max-w-2xl mx-auto">
            {capSteps.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.06}>
                <div className="relative">
                  <div className="flex items-start gap-5 mb-2">
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-lg ${
                        i === 3 ? 'bg-gradient-to-br from-red-500 to-red-600 ring-4 ring-red-100' : 'bg-gradient-to-br from-accent-500 to-accent-600'
                      }`}>
                        {i + 1}
                      </div>
                      {i < capSteps.length - 1 && (
                        <div className="flex flex-col items-center my-1">
                          <div className="w-0.5 h-6 bg-navy-200" />
                          <ArrowDown className="w-4 h-4 text-navy-300" />
                        </div>
                      )}
                    </div>
                    <div className="pt-2 pb-4">
                      <h4 className="font-heading font-semibold text-navy-800 mb-1">
                        {step.title}
                        {i === 3 && <span className="ml-2 text-xs font-normal px-2 py-0.5 bg-red-100 text-red-600 rounded-full">Critical Step</span>}
                      </h4>
                      <p className="text-sm text-navy-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ACAP Section */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="ACAP Guidance" subtitle="Everything you need to know about Against-CAP admissions" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {acapDetails.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className={`rounded-2xl border p-6 ${item.color} card-hover`}>
                  <div className="flex items-center gap-2 mb-3">
                    <item.icon className="w-5 h-5" />
                    <h4 className="font-heading font-semibold">{item.title}</h4>
                  </div>
                  <p className="text-sm leading-relaxed opacity-80">{item.content}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="CAP & ACAP FAQs" />
          <FAQAccordion items={capFaqs} />
          <div className="text-center mt-10">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl font-semibold hover:from-accent-600 hover:to-accent-700 transition-all shadow-md">
              Get CAP Strategy Help <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
