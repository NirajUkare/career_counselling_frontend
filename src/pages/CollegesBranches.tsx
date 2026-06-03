import { MapPin, Award, TrendingUp, IndianRupee, ArrowRight, ChevronRight, Briefcase, Sparkles } from 'lucide-react';
import { SectionHeading, FadeIn } from '../components/ui';
import { colleges } from '../data/colleges';
import { branches } from '../data/branches';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CollegesBranches() {
  const [showAll, setShowAll] = useState(false);
  const [activeBranch, setActiveBranch] = useState(0);
  const displayed = showAll ? colleges : colleges.slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Colleges & Branches</h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">Explore top engineering colleges in Maharashtra and find the perfect branch for your career goals.</p>
          </FadeIn>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Featured Colleges" subtitle="Top engineering colleges with placement data, fees, and accreditation details" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayed.map((c, i) => (
              <FadeIn key={c.id} delay={i * 0.05}>
                <div className="bg-white rounded-2xl shadow-premium border border-navy-100 overflow-hidden card-hover group">
                  <div className={`h-3 ${c.type === 'Government' ? 'bg-green-500' : c.type === 'Autonomous' ? 'bg-blue-500' : 'bg-accent-500'}`} />
                  <div className="p-5">
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider mb-2 ${
                      c.type === 'Government' ? 'bg-green-50 text-green-700' : c.type === 'Autonomous' ? 'bg-blue-50 text-blue-700' : 'bg-accent-50 text-accent-700'
                    }`}>{c.type}</span>
                    <h4 className="font-heading font-semibold text-navy-800 text-sm mb-1 leading-tight">{c.shortName}</h4>
                    <p className="text-xs text-navy-400 flex items-center gap-1 mb-3"><MapPin className="w-3 h-3" />{c.location}</p>
                    <div className="space-y-2 text-xs mb-4">
                      <div className="flex items-center justify-between"><span className="text-navy-500 flex items-center gap-1"><Award className="w-3 h-3" />Accreditation</span><span className="font-medium text-navy-700 text-right text-[11px]">{c.accreditation.split(',')[0]}</span></div>
                      <div className="flex items-center justify-between"><span className="text-navy-500 flex items-center gap-1"><TrendingUp className="w-3 h-3" />Avg Package</span><span className="font-semibold text-green-600">{c.avgPackage}</span></div>
                      <div className="flex items-center justify-between"><span className="text-navy-500 flex items-center gap-1"><IndianRupee className="w-3 h-3" />Fees</span><span className="font-medium text-navy-700">{c.fees}</span></div>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {c.branches.slice(0, 4).map(b => (
                        <span key={b} className="px-2 py-0.5 bg-navy-50 text-navy-600 rounded text-[10px] font-medium">{b}</span>
                      ))}
                      {c.branches.length > 4 && <span className="px-2 py-0.5 bg-navy-50 text-navy-400 rounded text-[10px]">+{c.branches.length - 4}</span>}
                    </div>
                    <button className="w-full py-2 rounded-lg text-xs font-semibold bg-navy-50 text-navy-700 hover:bg-navy-800 hover:text-white transition-all flex items-center justify-center gap-1">
                      Learn More <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          {!showAll && (
            <div className="text-center mt-8">
              <button onClick={() => setShowAll(true)} className="inline-flex items-center gap-2 px-6 py-3 bg-navy-800 text-white rounded-xl font-semibold text-sm hover:bg-navy-900 transition-colors">
                View All {colleges.length} Colleges <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Branch Explorer */}
      <section className="py-20 bg-navy-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Engineering Branch Explorer" subtitle="Deep dive into each engineering branch with career prospects and salary insights" />
          {/* Branch Tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {branches.map((b, i) => (
              <button key={b.id} onClick={() => setActiveBranch(i)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeBranch === i ? 'text-white shadow-lg' : 'bg-white text-navy-600 hover:bg-navy-100 border border-navy-200'
                }`}
                style={activeBranch === i ? { background: b.color } : {}}>
                {b.shortName}
              </button>
            ))}
          </div>
          {/* Active Branch Detail */}
          <FadeIn key={activeBranch}>
            <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-premium border border-navy-100 overflow-hidden">
              <div className="p-8 md:p-10" style={{ borderTop: `4px solid ${branches[activeBranch].color}` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold" style={{ background: branches[activeBranch].color }}>
                    {branches[activeBranch].shortName.substring(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-navy-900">{branches[activeBranch].name}</h3>
                    <p className="text-sm text-navy-400">{branches[activeBranch].shortName}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mt-6">
                  <div>
                    <h4 className="font-heading font-semibold text-navy-800 mb-2">Overview</h4>
                    <p className="text-sm text-navy-600 leading-relaxed mb-6">{branches[activeBranch].overview}</p>
                    <h4 className="font-heading font-semibold text-navy-800 mb-2">Future Scope</h4>
                    <p className="text-sm text-navy-600 leading-relaxed">{branches[activeBranch].futureScope}</p>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-navy-800 mb-2 flex items-center gap-2"><Briefcase className="w-4 h-4 text-accent-500" /> Career Opportunities</h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {branches[activeBranch].careerOpportunities.map(c => (
                        <span key={c} className="px-3 py-1.5 bg-navy-50 text-navy-700 rounded-lg text-xs font-medium">{c}</span>
                      ))}
                    </div>
                    <h4 className="font-heading font-semibold text-navy-800 mb-2 flex items-center gap-2"><IndianRupee className="w-4 h-4 text-green-500" /> Salary Range</h4>
                    <p className="text-sm font-medium text-green-600 mb-6">{branches[activeBranch].salaryRange}</p>
                    <h4 className="font-heading font-semibold text-navy-800 mb-2 flex items-center gap-2"><Sparkles className="w-4 h-4 text-purple-500" /> Top Recruiters</h4>
                    <div className="flex flex-wrap gap-2">
                      {branches[activeBranch].topRecruiters.map(r => (
                        <span key={r} className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium">{r}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-4">Need Help Choosing the Right College & Branch?</h2>
          <p className="text-white/90 mb-8">Our expert counsellor can create a personalized shortlist based on your rank and career goals.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-accent-600 rounded-2xl font-bold text-lg hover:bg-navy-50 transition-all shadow-lg">
            Get Personalized Guidance <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
