import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, Phone, MessageCircle } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Students', path: '/students' },
  { name: 'Parents', path: '/parents' },
  { name: 'Meet Your Mentor', path: '/mentor' },
  { name: 'CAP Tools', path: '/cap-tools' },
  { name: 'CAP & ACAP Guidance', path: '/cap-guidance' },
  { name: 'Colleges & Branches', path: '/colleges' },
  { name: 'Packages', path: '/packages' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass shadow-lg py-2' : 'bg-white/95 py-3'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-navy-800 to-accent-500 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-heading font-bold text-navy-800">NextStep</span>
              <span className="text-xs block text-navy-500 -mt-1 font-medium">Career Counselling</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'text-accent-500 bg-accent-50'
                    : 'text-navy-700 hover:text-accent-500 hover:bg-navy-50'
                }`}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="#contact" className="flex items-center gap-2 px-4 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md">
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <Link to="/contact" className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md">
              <Phone className="w-4 h-4" />
              Book Free Consultation
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="xl:hidden p-2 rounded-lg hover:bg-navy-50 text-navy-700 transition-colors" aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`xl:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[600px] mt-4' : 'max-h-0'}`}>
          <div className="bg-white rounded-2xl shadow-xl p-4 border border-navy-100">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  location.pathname === link.path
                    ? 'text-accent-500 bg-accent-50'
                    : 'text-navy-700 hover:bg-navy-50'
                }`}>
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-navy-100">
              <a href="#" className="flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-xl text-sm font-semibold">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
              <Link to="/contact" className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl text-sm font-semibold">
                <Phone className="w-4 h-4" /> Book Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
