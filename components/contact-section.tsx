'use client';

import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send, ArrowUp } from 'lucide-react';

export function ContactSection() {
  const [animateContact, setAnimateContact] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateContact(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setFormStatus('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
    setTimeout(() => setFormStatus(''), 4000);
  };

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 px-6 overflow-hidden bg-slate-950">
      <style jsx global>{`
        .input-glow:focus {
          box-shadow: 0 0 15px rgba(0, 243, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
        }
        .bg-grid {
          background-image: radial-gradient(rgba(0, 243, 255, 0.05) 1px, transparent 1px);
          background-size: 30px 30px;
        }
      `}</style>

      {/* Background Decorative Grid & Orbs */}
      <div className="absolute inset-0 bg-grid pointer-events-none"></div>
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-bold tracking-[0.3em] uppercase mb-3">Reach Out</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Let's Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Something New</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">Currently accepting new projects and consulting opportunities for Q3 2026.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-4 space-y-4" style={{ animation: animateContact ? 'fade-in 0.8s ease-out' : 'none' }}>
            {[
              { icon: Mail, label: 'Email', value: 'alex@visionary.dev', sub: 'Primary contact' },
              { icon: MapPin, label: 'Location', value: 'San Francisco, CA', sub: 'Available for remote work' },
            ].map((item, i) => (
              <div key={i} className="glass p-6 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all group">
                <item.icon className="w-6 h-6 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-bold text-sm uppercase tracking-wider">{item.label}</h3>
                <p className="text-gray-200 font-medium mb-1">{item.value}</p>
                <p className="text-gray-500 text-xs">{item.sub}</p>
              </div>
            ))}

            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/5">
              <h4 className="text-white font-bold mb-4">Social Presence</h4>
              <div className="flex gap-4">
                {[Github, Linkedin, Twitter].map((Icon, idx) => (
                  <a key={idx} href="#" className="p-3 bg-white/5 rounded-xl text-gray-400 hover:text-cyan-400 hover:bg-white/10 transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-8" style={{ animation: animateContact ? 'slide-up 0.8s ease-out 0.2s both' : 'none' }}>
            <form onSubmit={handleSubmit} className="glass p-8 md:p-10 rounded-3xl border border-white/5 relative">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-slate-900/50 border border-white/10 rounded-xl text-white input-glow transition-all outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 bg-slate-900/50 border border-white/10 rounded-xl text-white input-glow transition-all outline-none"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Project Details</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-5 py-4 bg-slate-900/50 border border-white/10 rounded-xl text-white input-glow transition-all outline-none resize-none"
                  placeholder="Tell me about your project goals..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full md:w-auto px-10 py-4 bg-white text-slate-950 rounded-xl font-bold transition-all hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(0,243,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex items-center justify-center gap-2">
                  {isSubmitting ? 'Processing...' : 'Send Message'}
                  {!isSubmitting && <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </span>
              </button>

              {formStatus && (
                <div className="mt-4 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400 text-sm text-center font-medium animate-pulse">
                  {formStatus}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-2xl font-black text-white tracking-tighter mb-2">Siddhi<span className="text-cyan-400">.</span>Bhoite</span>
              <p className="text-gray-500 text-xs">Architecting the future of the web &copy; 2026</p>
            </div>
            
            <div className="flex items-center gap-8">
              <a href="#about" className="text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest">About</a>
              <a href="#projects" className="text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest">Work</a>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/5"
              >
                <ArrowUp className="w-5 h-5 text-cyan-400 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}