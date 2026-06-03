import { Mail, Phone, MapPin, MessageCircle, Clock, Send, ArrowRight } from 'lucide-react';
import { SectionHeading, FadeIn } from '../components/ui';

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Get in Touch</h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">Ready to start your engineering admission journey? Reach out and let's plan your future together.</p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <FadeIn>
              <h2 className="text-2xl font-heading font-bold text-navy-900 mb-6">Let's Connect</h2>
              <p className="text-navy-600 mb-8 leading-relaxed">
                Have questions about engineering admissions, CAP rounds, or need personalized guidance? We're here to help. Reach out through any of the channels below.
              </p>
              <div className="space-y-5 mb-8">
                {[
                  { icon: Phone, label: 'Phone', value: '+91 98765 43210', sub: 'Mon-Sat, 10AM - 7PM' },
                  { icon: Mail, label: 'Email', value: 'hello@nextstepcc.in', sub: 'We respond within 4 hours' },
                  { icon: MapPin, label: 'Office', value: 'Pune, Maharashtra', sub: 'By appointment only' },
                  { icon: Clock, label: 'Working Hours', value: 'Mon - Sat, 10AM - 7PM', sub: 'Sunday by appointment' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-50 flex items-center justify-center text-accent-500 shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-navy-800">{item.value}</p>
                      <p className="text-xs text-navy-400">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href="#" className="inline-flex items-center gap-2 px-6 py-3.5 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg">
                <MessageCircle className="w-5 h-5" /> WhatsApp Us Directly
              </a>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-3xl shadow-xl border border-navy-100 p-8">
                <h3 className="text-xl font-heading font-bold text-navy-900 mb-2">Book a Free Consultation</h3>
                <p className="text-sm text-navy-500 mb-6">Fill in your details and we'll get back to you within 4 hours.</p>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-navy-600 mb-1 block">Full Name *</label>
                      <input type="text" placeholder="Your full name" className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none text-sm transition-all" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-navy-600 mb-1 block">Phone Number *</label>
                      <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none text-sm transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-navy-600 mb-1 block">Email Address *</label>
                    <input type="email" placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none text-sm transition-all" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-navy-600 mb-1 block">Exam & Percentile</label>
                    <input type="text" placeholder="e.g., MHT-CET 94.2%ile" className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none text-sm transition-all" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-navy-600 mb-1 block">Your Message</label>
                    <textarea placeholder="Tell us about your requirements..." rows={4} className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none text-sm transition-all resize-none" />
                  </div>
                  <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-accent-600 hover:to-accent-700 transition-all shadow-md hover:shadow-lg">
                    <Send className="w-4 h-4" /> Submit & Book Consultation
                  </button>
                  <p className="text-xs text-center text-navy-400">🔒 Your information is safe and will never be shared.</p>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-navy-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-navy-200/50 rounded-3xl h-64 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-navy-400 mx-auto mb-2" />
              <p className="text-navy-500 font-medium">Office Location — Pune, Maharashtra</p>
              <p className="text-sm text-navy-400">Consultations available both online and in-person</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
