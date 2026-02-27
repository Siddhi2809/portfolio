'use client';

import { useEffect, useRef, useState } from 'react';

const skills = [
  { name: 'React', proficiency: 85 },
  { name: 'TypeScript', proficiency: 85 },
  { name: 'Node.js', proficiency: 95 },
  { name: 'Next.js', proficiency: 95 },
  { name: 'Tailwind CSS', proficiency: 94 },
  { name: 'MongoDB', proficiency: 90 },
  { name: 'PostgreSQL', proficiency: 75 },
  { name: 'REST APIs', proficiency: 90 },
];

export function SkillsSection() {
  const [animateSkills, setAnimateSkills] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateSkills(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden bg-slate-950"
    >
      {/* --- Custom CSS Animations --- */}
      <style jsx global>{`
        @keyframes glow-breathe {
          0%, 100% { box-shadow: 0 0 5px rgba(0, 243, 255, 0.1), 0 0 10px rgba(189, 0, 255, 0.05); }
          50% { box-shadow: 0 0 20px rgba(0, 243, 255, 0.2), 0 0 30px rgba(189, 0, 255, 0.1); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .skill-card:hover {
          transform: translateY(-5px) scale(1.02);
          border-color: rgba(0, 243, 255, 0.5);
          background: rgba(255, 255, 255, 0.05);
        }
      `}</style>

      {/* Background Decorative Circles */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">
            My expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of the technologies and tools I use to build modern web applications.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card glass p-6 rounded-xl border border-white/10 transition-all duration-300 relative overflow-hidden group"
              style={{
                animation: animateSkills
                  ? `slide-in 0.6s ease-out ${index * 0.1}s both, glow-breathe 4s infinite ease-in-out`
                  : 'none',
              }}
            >
              {/* Card Hover Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

              {/* Skill header */}
              <div className="flex justify-between items-center mb-4 relative z-10">
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">{skill.name}</h3>
                <span className="text-cyan-400 text-sm font-bold">
                  {skill.proficiency}%
                </span>
              </div>

              {/* Progress bar background */}
              <div className="h-3 bg-slate-900/80 rounded-full overflow-hidden border border-white/5 relative">
                {/* Animated progress bar */}
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-1000 ease-out relative"
                  style={{
                    width: animateSkills ? `${skill.proficiency}%` : '0%',
                  }}
                >
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 w-full h-full" 
                       style={{
                         background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                         animation: 'shimmer 2s infinite linear'
                       }}>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Projects Completed', value: '25+' },
            { label: 'Years of Experience', value: '5+' },
            { label: 'Happy Clients', value: '40+' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="glass p-8 rounded-xl text-center border border-white/10 hover:border-cyan-500/30 transition-all group"
              style={{
                animation: animateSkills ? `fade-in 0.8s ease-out ${0.5 + index * 0.1}s both` : 'none',
              }}
            >
              <div className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  {stat.value}
                </span>
              </div>
              <p className="text-gray-400 text-sm tracking-wide uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}