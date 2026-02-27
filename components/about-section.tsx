'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles, Target, Zap, Code2, Rocket, Globe } from 'lucide-react';

export function AboutSection() {
  const [animateAbout, setAnimateAbout] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateAbout(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const strengths = [
    { icon: Sparkles, title: 'Problem Solving', color: 'text-blue-400' },
    { icon: Target, title: 'Clean Architecture', color: 'text-purple-400' },
    { icon: Zap, title: 'Performance Focused', color: 'text-cyan-400' },
  ];

  const services = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      desc: 'Building scalable web applications using React, Node.js, Express, and MongoDB.'
    },
    {
      icon: Globe,
      title: 'Frontend Engineering',
      desc: 'Creating responsive and modern UI using React.js, Next.js, Tailwind CSS & Bootstrap.'
    },
    {
      icon: Rocket,
      title: 'API & Backend Integration',
      desc: 'Developing REST APIs, authentication systems, and database-driven applications.'
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden bg-slate-950"
    >
      <style jsx global>{`
        .about-card-glow:hover {
          box-shadow: 0 0 20px rgba(0, 243, 255, 0.1);
          border-color: rgba(0, 243, 255, 0.3);
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-16">

          {/* LEFT SIDE */}
          <div
            className="md:w-3/5 space-y-8"
            style={{ animation: animateAbout ? 'fade-in 0.8s ease-out' : 'none' }}
          >
            <div>
              <p className="text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase mb-3">
                About Me
              </p>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Building Scalable & Modern{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  Web Experiences
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                I am a motivated <span className="text-white font-medium">Full-Stack MERN Developer</span> 
                and MCA student based in Pune, passionate about building responsive and scalable 
                web applications that solve real-world problems.
              </p>

              <p>
                I have worked as a <span className="text-white font-medium">Frontend Developer Intern</span> 
                at Cognifyz Technologies where I optimized responsive UI components and improved 
                cross-browser compatibility. Currently, I am contributing as a 
                <span className="text-white font-medium"> Web Development Intern</span> at 
                Jisnu Digital Solutions, assisting in building scalable features and modern web interfaces.
              </p>

              <p>
                My key projects include <span className="text-white font-medium">Evenizers</span> 
                (Event E-commerce Platform), <span className="text-white font-medium">Wundurlust</span> 
                (Travel Discovery App built with MVC architecture), and a 
                <span className="text-white font-medium"> Weather App</span> using React & APIs.
              </p>

              <p>
                I continuously strengthen my expertise in React, Node.js, MongoDB, Java, and 
                Data Structures while actively participating in coding events and tech workshops.
              </p>
            </div>

            {/* STRENGTHS */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {strengths.map((s, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center p-4 rounded-xl bg-white/5 border border-white/10 text-center group transition-all hover:bg-white/10"
                >
                  <s.icon className={`w-6 h-6 mb-2 ${s.color}`} />
                  <span className="text-white text-xs font-bold uppercase tracking-tighter">
                    {s.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div
            className="md:w-2/5 flex flex-col gap-4"
            style={{ animation: animateAbout ? 'slide-up 0.8s ease-out 0.2s both' : 'none' }}
          >
            <p className="text-purple-400 text-sm font-bold tracking-[0.2em] uppercase mb-1">
              Expertise
            </p>

            {services.map((service, index) => (
              <div
                key={index}
                className="about-card-glow group p-6 rounded-2xl border border-white/5 bg-white/5 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex gap-4 relative z-10">
                  <div className="p-3 bg-white/5 rounded-lg h-fit group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-all">
                    <service.icon className="w-5 h-5" />
                  </div>

                  <div>
                    <h4 className="text-white font-bold mb-1">
                      {service.title}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* CTA */}
            <div className="mt-2 p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-700 text-white text-center shadow-lg shadow-blue-500/10 transition-transform hover:scale-[1.02]">
              <p className="font-bold text-lg mb-1">
                Let’s build something impactful.
              </p>
              <p className="text-white/80 text-xs">
                Open to Frontend / Full-Stack Developer roles & internships.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}