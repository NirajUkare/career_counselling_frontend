import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, ArrowRight, Heart, Globe, MessageSquare, Briefcase, Camera, Play } from 'lucide-react';

const quickLinks = [
  { name: 'Home', path: '/' }, { name: 'Students', path: '/students' },
  { name: 'Parents', path: '/parents' }, { name: 'Meet Your Mentor', path: '/mentor' },
  { name: 'Packages', path: '/packages' }, { name: 'Contact', path: '/contact' },
];
const services = [
  'Rank Analysis', 'College Shortlisting', 'Branch Guidance', 'CAP Round Strategy',
  'ACAP Guidance', 'Parent Consultation',
];
const resources = [
  'CAP Round Handbook', 'College Selection Guide', 'Branch Selection Guide',
  'Admission Timeline', 'Document Checklist',
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-accent-500 to-accent-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-3">Still Confused About Admissions?</h2>
          <p className="text-white/90 mb-6 text-lg">Get expert guidance and make the right decision for your future.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-accent-600 rounded-2xl font-bold text-lg hover:bg-navy-50 transition-all duration-200 shadow-lg hover:shadow-xl">
            Book a Free Consultation Today <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-accent-400 to-accent-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-lg font-heading font-bold">NextStep</span>
                <span className="text-xs block text-navy-300 -mt-1">Career Counselling</span>
              </div>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-6 max-w-sm">
              Expert guidance for MHT-CET, JEE Main, CAP Rounds & ACAP Admissions. Helping students make informed engineering admission decisions since 2019.
            </p>
            <div className="flex flex-col gap-2 text-sm text-navy-300">
              <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-accent-400" /> hello@nextstepcc.in</span>
              <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-accent-400" /> +91 98765 43210</span>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-accent-400" /> Pune, Maharashtra, India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-accent-400">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.path}><Link to={l.path} className="text-sm text-navy-300 hover:text-white transition-colors">{l.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-accent-400">Services</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s}><span className="text-sm text-navy-300">{s}</span></li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-accent-400">Resources</h4>
            <ul className="space-y-2">
              {resources.map((r) => (
                <li key={r}><span className="text-sm text-navy-300">{r}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-navy-400 flex items-center gap-1">
            © 2025 NextStep Career Counselling. Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in Pune
          </div>
          <div className="flex items-center gap-3 text-sm text-navy-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
          <div className="flex items-center gap-3">
            {[Globe, MessageSquare, Briefcase, Camera, Play].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-lg bg-navy-800 hover:bg-accent-500 flex items-center justify-center text-navy-400 hover:text-white transition-all duration-200">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
