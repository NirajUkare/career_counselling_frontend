import { BarChart3, Search, CheckSquare, Building, ArrowRight, Lock } from 'lucide-react';
import { SectionHeading, FadeIn } from '../components/ui';
import { Link } from 'react-router-dom';

const tools = [
  { title: 'College Comparator', desc: 'Compare two or more colleges side-by-side on placements, fees, faculty, infrastructure, and student reviews.', icon: Building, color: 'from-blue-500 to-blue-600',
    mockData: [
      { label: 'College', a: 'COEP Pune', b: 'VJTI Mumbai' },
      { label: 'Avg Package', a: '₹9.5 LPA', b: '₹10.2 LPA' },
      { label: 'Fees/Year', a: '₹1.2L', b: '₹85K' },
      { label: 'NIRF Rank', a: '#65', b: '#78' },
    ]
  },
  { title: 'Rank Predictor', desc: 'Enter your MHT-CET or JEE Main score to predict your rank and see matching colleges.', icon: BarChart3, color: 'from-green-500 to-green-600',
    mockData: [
      { label: 'Percentile', a: '94.2%ile', b: '' },
      { label: 'Predicted Rank', a: '~5,800', b: '' },
      { label: 'Top Match', a: 'COEP CSE', b: '' },
      { label: 'Safe Options', a: '12 Colleges', b: '' },
    ]
  },
  { title: 'Branch Suitability Checker', desc: 'Answer a few questions about your interests and aptitude to find the best engineering branch for you.', icon: CheckSquare, color: 'from-purple-500 to-purple-600',
    mockData: [
      { label: 'Best Match', a: 'AI & Data Science', b: '' },
      { label: 'Score', a: '92% Fit', b: '' },
      { label: '2nd Best', a: 'Computer Science', b: '' },
      { label: 'Score', a: '87% Fit', b: '' },
    ]
  },
  { title: 'College Shortlisting Tool', desc: 'Generate a personalized shortlist of colleges based on your rank, preferences, and budget.', icon: Search, color: 'from-orange-500 to-orange-600',
    mockData: [
      { label: 'Category', a: 'Open', b: '' },
      { label: 'Budget', a: '< ₹2L/yr', b: '' },
      { label: 'Matches', a: '18 Colleges', b: '' },
      { label: 'Branch', a: 'CSE/IT/AI&DS', b: '' },
    ]
  },
];

export default function CAPTools() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">CAP Admission Tools</h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">Powerful tools to help you make data-driven decisions about your engineering admission. Compare, predict, and plan with confidence.</p>
          </FadeIn>
        </div>
      </section>

      {/* Tools Dashboard */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Your Admission Toolkit" subtitle="Interactive tools designed to simplify your college and branch selection process" />
          <div className="grid md:grid-cols-2 gap-8">
            {tools.map((tool, i) => (
              <FadeIn key={tool.title} delay={i * 0.1}>
                <div className="bg-white rounded-3xl shadow-premium border border-navy-100 overflow-hidden card-hover">
                  {/* Header */}
                  <div className={`bg-gradient-to-r ${tool.color} p-6 text-white`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                        <tool.icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading font-bold text-lg">{tool.title}</h3>
                    </div>
                    <p className="text-sm text-white/80">{tool.desc}</p>
                  </div>
                  {/* Mock Interface */}
                  <div className="p-6">
                    <div className="bg-navy-50/50 rounded-2xl border border-navy-100 p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-green-400" />
                        <span className="text-xs text-navy-400 font-medium">Sample Output</span>
                      </div>
                      {tool.mockData.map((row) => (
                        <div key={row.label} className="flex items-center justify-between py-2 border-b border-navy-100 last:border-0 text-sm">
                          <span className="text-navy-500">{row.label}</span>
                          <div className="flex gap-4">
                            <span className="font-semibold text-navy-800">{row.a}</span>
                            {row.b && <span className="font-semibold text-accent-500">{row.b}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-4 py-3 rounded-xl bg-navy-800 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-navy-900 transition-colors">
                      <Lock className="w-4 h-4" /> Available with Packages
                    </button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/packages" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-2xl font-bold text-lg hover:from-accent-600 hover:to-accent-700 transition-all shadow-lg">
              Unlock All Tools <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
