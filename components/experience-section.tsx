'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Briefcase, Award, Calendar } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: ' Frontend Developer',
    company: ' Cognifyz Technologies ',
    period: 'Jan 2025 – Feb 2025 ',
    achievements: [
      'Developed and optimized responsive web components using React.js and Tailwind CSS. ',
    ],
  },
  {
    id: 2,
    role: 'Jisnu Digital Solutions Pvt. Ltd.',
    company: 'Digital Solutions',
    period: 'Aug 2025 – Present ',
    achievements: [
      ' Assisting in building and maintaining scalable web applications using modern web technologies. Collaborating with the development team to design, develop, and test new features.',
    ],
  },
  
];

const certifications = [
  { name: ' Full-Stack MERN Developer', issuer: 'Apna College', date: '2025' },
  { name: 'Complete Java and DSA Mastery ', issuer: 'Apna College', date: '2025' },
  { name: 'Java Development', issuer: 'Innovation Academy', date: '2024'},
 
];

export function ExperienceSection() {
  const [animateExperience, setAnimateExperience] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateExperience(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden bg-slate-950"
    >
      <style jsx global>{`
        @keyframes line-grow {
          from { height: 0; }
          to { height: 100%; }
        }
        .cert-card {
          background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%);
          backdrop-filter: blur(10px);
        }
        .cert-card:hover {
          background: linear-gradient(135deg, rgba(0, 243, 255, 0.1) 0%, rgba(189, 0, 255, 0.1) 100%);
        }
      `}</style>

      {/* Background Orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
            <Briefcase className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">Career Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Experience & Growth</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A track record of delivering high-impact digital solutions and continuous learning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-8 relative">
            {/* The Vertical Animated Line */}
            <div className="absolute left-0 top-0 w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent" 
                 style={{ 
                   animation: animateExperience ? 'line-grow 2s ease-out forwards' : 'none' 
                 }}>
            </div>

            <div className="space-y-12 pl-8">
              {experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className="relative group"
                  style={{
                    animation: animateExperience ? `fade-in 0.8s ease-out ${index * 0.2}s both` : 'none',
                  }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors z-20"></div>

                  <div className="glass p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-500 group-hover:translate-x-2">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{exp.role}</h4>
                        <div className="flex items-center gap-2 text-cyan-400 font-medium">
                          <span>{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400 text-sm bg-white/5 px-3 py-1 rounded-full border border-white/10">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                    </div>

                    <ul className="grid grid-cols-1 md:grid-cols-1 gap-3">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex gap-3 text-gray-300 text-sm items-start">
                          <CheckCircle className="w-5 h-5 text-cyan-500/50 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-6 h-6 text-purple-500" />
              <h3 className="text-2xl font-bold text-white">Skills Verified</h3>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={cert.name}
                  className="cert-card p-6 rounded-xl border border-white/10 transition-all duration-300 group hover:-translate-y-1"
                  style={{
                    animation: animateExperience ? `slide-up 0.6s ease-out ${(index + 3) * 0.1}s both` : 'none',
                  }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="p-2 bg-purple-500/10 rounded-lg group-hover:bg-purple-500/20 transition-colors">
                      <Award className="w-5 h-5 text-purple-400" />
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 group-hover:text-purple-400 uppercase tracking-widest">{cert.date}</span>
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1 leading-tight group-hover:text-purple-400 transition-colors">
                    {cert.name}
                  </h4>
                  <p className="text-gray-500 text-xs">{cert.issuer}</p>
                </div>
              ))}
            </div>

            {/* View More Skill CTA */}
            <div className="pt-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/5 text-center">
                    <p className="text-gray-400 text-sm mb-4 italic">Continuous learning is the key to mastering the web.</p>
                    <div className="h-px w-12 bg-gray-700 mx-auto"></div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}