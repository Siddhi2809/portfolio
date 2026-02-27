"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Download } from "lucide-react";
const AnimatedCircles = () => {
  const colors = [
    "bg-blue-500",
    "bg-purple-500",
    "bg-cyan-400",
    "bg-pink-500",
    "bg-indigo-500",
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className={`absolute rounded-full mix-blend-screen filter blur-xl opacity-30 ${colors[i % colors.length]}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 100 + 50}px`,
            height: `${Math.random() * 100 + 50}px`,
            animation: `float-circle ${Math.random() * 10 + 10}s ease-in-out infinite alternate`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
      <style jsx global>{`
        @keyframes float-circle {
          0% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(
                ${Math.random() * 50}px,
                ${Math.random() * 50}px
              )
              scale(1.2);
          }
          66% {
            transform: translate(
                ${Math.random() * -50}px,
                ${Math.random() * 20}px
              )
              scale(0.8);
          }
          100% {
            transform: translate(
                ${Math.random() * 30}px,
                ${Math.random() * -50}px
              )
              scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export function HeroSection() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Frontend Developer / MERN Stack";
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!isTyping || displayedText.length === fullText.length) {
      if (displayedText.length === fullText.length) {
        setIsTyping(false);
      }
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedText(fullText.slice(0, displayedText.length + 1));
    }, 50);

    return () => clearTimeout(timer);
  }, [displayedText, isTyping]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden bg-slate-950"
    >
      {/* Background Glows */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-neon-blue/5 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 left-10 w-72 h-72 bg-neon-purple/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      {/* --- The Animated Colorful Circles --- */}
      <AnimatedCircles />

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left side - Text content */}
        <div
          className="flex flex-col gap-6 animate-fade-in"
          style={{ animation: "fade-in 0.8s ease-out" }}
        >
          <div>
            <p className="text-neon-blue text-sm font-semibold tracking-widest uppercase mb-4">
              Welcome to my portfolio
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 text-balance">
              Siddhi Bhoite
            </h1>
            <p className="text-xl text-gray-400 mb-4">
              Crafting elegant digital experiences
            </p>
          </div>

          {/* Typing effect */}
          <div className="h-12 flex items-center">
            <span className="text-2xl font-semibold text-white bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan bg-clip-text">
              {displayedText}
              {isTyping && <span className="animate-pulse">|</span>}
            </span>
          </div>

          {/* Bio */}
          <p className="text-gray-300 leading-relaxed max-w-lg">
            I am an MCA student and Full-Stack MERN Developer based in Pune,
            passionate about building scalable and user-focused web
            applications. I specialize in React, Node.js, and modern frontend
            technologies, with hands-on experience through internships and
            real-world full-stack projects.
          </p>

          {/* CTA Buttons */}

          <div className="flex flex-wrap gap-4 pt-4">
            {/* Download Resume */}
            <a
              href="/Siddhi_Bhoite_8530241573.pdf"
              download="Siddhi_Bhoite_Resume.pdf"
              className="px-8 py-3 border border-white/20 bg-gradient-to-r from-neon-blue to-neon-purple text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center gap-2 backdrop-blur-sm"            >
              <Download size={18} />
              Download Resume
            </a>

            {/* Contact Me */}
            <button
              onClick={() => {
                const element = document.getElementById("contact");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="px-8 py-3 border border-white/20 text-neon-blue rounded-lg font-semibold hover:bg-neon-blue/10 transition-all duration-300"
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Right side - Animated profile image */}
        <div
          className="flex justify-center items-center"
          style={{ animation: "slide-in 0.8s ease-out" }}
        >
          <div className="relative w-80 h-80">
            {/* Gradient ring animation */}
            <div
              className="absolute inset-0 rounded-full border-2 opacity-60"
              style={{
                animation: "gradient-ring 8s linear infinite",
                borderColor: "var(--neon-blue)",
              }}
            ></div>

            {/* Inner glowing circle */}
            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30"></div>

            {/* Profile image placeholder with floating animation */}
            <div
              className="absolute inset-8 rounded-full bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 border border-white/20 flex items-center justify-center overflow-hidden"
              style={{ animation: "float 3s ease-in-out infinite" }}
            >
              <img
                src="/profile-placeholder.png"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-neon-cyan/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-neon-purple/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
        <ChevronDown className="w-6 h-6 text-neon-blue" />
      </div>
    </section>
  );
}
