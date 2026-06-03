import { SectionHeading, FadeIn, PricingCard } from '../components/ui';
import { packages } from '../data/content';
import { Check, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const comparisonRows = [
  { feature: 'Rank Analysis', starter: true, pro: true, complete: true },
  { feature: 'College Suggestions', starter: true, pro: true, complete: true },
  { feature: 'Branch Guidance', starter: true, pro: true, complete: true },
  { feature: 'Consultation Sessions', starter: '1 Session', pro: '3 Sessions', complete: 'Unlimited' },
  { feature: 'Personalized Shortlist', starter: false, pro: true, complete: true },
  { feature: 'College Comparison Report', starter: false, pro: true, complete: true },
  { feature: 'Branch Suitability Analysis', starter: false, pro: true, complete: true },
  { feature: 'CAP Strategy Document', starter: false, pro: true, complete: true },
  { feature: 'Option Form Review', starter: false, pro: true, complete: true },
  { feature: 'Parent Consultation', starter: false, pro: true, complete: true },
  { feature: 'CAP Round Live Assistance', starter: false, pro: false, complete: true },
  { feature: 'ACAP Guidance', starter: false, pro: false, complete: true },
  { feature: 'Document Verification Support', starter: false, pro: false, complete: true },
  { feature: 'Priority WhatsApp Support', starter: false, pro: false, complete: true },
  { feature: '1-Year Career Access', starter: false, pro: false, complete: true },
];

function CellContent({ val }: { val: boolean | string }) {
  if (typeof val === 'string') return <span className="text-sm font-medium text-navy-700">{val}</span>;
  return val ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-navy-300 mx-auto" />;
}

export default function Packages() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Counselling Packages</h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">Choose the right level of support for your engineering admission journey. Every package delivers personalized, expert guidance.</p>
          </FadeIn>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.id} delay={i * 0.15}>
                <PricingCard pkg={pkg} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Compare Packages" subtitle="See exactly what's included in each package" />
          <FadeIn>
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-premium border border-navy-100 overflow-hidden overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="bg-navy-800 text-white">
                    <th className="text-left p-4 font-heading font-semibold">Feature</th>
                    <th className="p-4 text-center font-heading font-semibold">Starter</th>
                    <th className="p-4 text-center font-heading font-semibold bg-accent-500">Pro ⭐</th>
                    <th className="p-4 text-center font-heading font-semibold">Complete</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={row.feature} className={`${i % 2 ? 'bg-navy-50/50' : 'bg-white'} border-b border-navy-100`}>
                      <td className="p-4 text-sm text-navy-700 font-medium">{row.feature}</td>
                      <td className="p-4 text-center"><CellContent val={row.starter} /></td>
                      <td className="p-4 text-center bg-accent-50/30"><CellContent val={row.pro} /></td>
                      <td className="p-4 text-center"><CellContent val={row.complete} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-4">Not Sure Which Package is Right for You?</h2>
          <p className="text-white/90 mb-8 text-lg">Book a free 15-minute consultation and we'll recommend the best package based on your needs.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-accent-600 rounded-2xl font-bold text-lg hover:bg-navy-50 transition-all shadow-lg">
            Book Free Consultation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
