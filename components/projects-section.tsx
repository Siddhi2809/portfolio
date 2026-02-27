'use client';

import { useEffect, useRef, useState } from 'react';
import { Github, ExternalLink, Code2, Layers } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory management and secure payment processing.',
    image: '/Eccomarce Platform.png',
    tags: ['React', 'Node.js', 'MongoDB', 'next.js','vercel'],
    github: 'https://github.com/SarveshBhoite/evenisersnew.git',
    demo: 'https://evenisersnew.vercel.app/',
    category: 'E-Commerce'
  },
  {
    id: 2,
    title: 'Shravan Electricals',
    description: 'A responsive web application for an electrical services company with dynamic content management and customer inquiry features.',
    image: '/shravan electrical.png',
    tags: ['Next.js', 'TypeScript',  'Tailwind'],
    github: 'https://github.com/SarveshBhoite/shravanelectrical.git',
    demo: 'https://shravanelectricals.com/',
    category: 'Electrical Services'
  },
  {
    id: 3,
    title: 'Doda Properties',
    description: 'Advanced analytics dashboard for tracking social media metrics with interactive charts.',
    image: '/Doda.png',
    tags: ['React', 'Next.js', 'vercel', 'Tailwind'],
    github: 'https://github.com/SarveshBhoite/DoDa-Real-estate.git',
    demo: 'https://www.dodaproperties.in/',
    category: 'Real Estate'
  },
  {
    id: 4,
    title: 'Pp Painting',
    description: 'Intelligent chatbot powered by machine learning with natural language processing.',
    image: '/painting.png',
    tags: ['Next.js', 'OpenAI', 'TypeScript', 'React'],
    github: 'https://github.com/SarveshBhoite/PP-Painting.git',
    demo: 'https://www.pppaintingsservices.com/#',
    category: 'Painting Services'
  },
  {
    id:5,
    title:'Jisnu Digital',
    description:'A modern portfolio website showcasing creative work with smooth animations and responsive design and also buy services online',
    image:'/jisnu.png',
    tags:['Next.js','mongodb','Node.js','Tailwind','vercel'],
    github:'https://github.com/SarveshBhoite/jisnusite.git',
    demo:'https://jisnusite.vercel.app/',
    category:'Full Stack portfolio'
  }
];

export function ProjectsSection() {
  const [animateProjects, setAnimateProjects] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateProjects(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative py-24 px-6 overflow-hidden bg-slate-950">
      <style jsx global>{`
        @keyframes border-trace {
          0%, 100% { border-color: rgba(0, 243, 255, 0.2); }
          50% { border-color: rgba(189, 0, 255, 0.5); }
        }
        .project-card:hover .project-image {
          transform: scale(1.1) rotate(2deg);
        }
      `}</style>

      {/* Background Orbs */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">Showcase</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of my recent works where design meets functional excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="project-card group relative glass rounded-2xl overflow-hidden border border-white/10 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,243,255,0.15)]"
              style={{
                animation: animateProjects ? `slide-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) ${index * 0.15}s both` : 'none',
                animationName: animateProjects ? 'fade-in' : ''
              }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image w-full h-full object-cover transition-transform duration-700 ease-out"
                />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-tighter rounded-md border border-white/20">
                    {project.category}
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                  <a href={project.github} className="group/icon p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-cyan-500 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <Github className="w-6 h-6 text-white" />
                  </a>
                  <a href={project.demo} className="group/icon p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-purple-500 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75">
                    <ExternalLink className="w-6 h-6 text-white" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <Code2 className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-1 bg-white/5 text-gray-300 rounded uppercase tracking-wider border border-white/10 group-hover:border-cyan-500/30 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Animated Line */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}