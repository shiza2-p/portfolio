import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";

// Assets
import argusBanner from "../assets/argus_banner.png"; 
import bookverseThumb from "../assets/bookverse_display.png"; 
import littleLemonLogo from "../assets/logo.png"; 

export default function Projects() {
  const ref = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ySpring = useSpring(useTransform(scrollYProgress, [0, 1], [0, -50]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    setMousePosition({ x: clientX - left - width / 2, y: clientY - top - height / 2 });
  };

  return (
    <section ref={ref} id="projects" className="py-24 px-6 md:px-32 bg-slate-950 text-white overflow-hidden">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col mb-16 max-w-4xl">
        <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-pink-500 text-[11px] font-bold tracking-[0.4em] uppercase mb-4 italic">
          Selected Works
        </motion.span>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter italic">Featured <span className="text-pink-500 not-italic px-2">Projects.</span></h2>
      </div>

      {/* --- Tier 1: ARGUS-EYE --- */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
        style={{
          y: ySpring,
          rotateX: useSpring(mousePosition.y / -25, { stiffness: 100, damping: 30 }),
          rotateY: useSpring(mousePosition.x / 25, { stiffness: 100, damping: 30 }),
          perspective: 1000,
        }}
        className="relative p-8 md:p-10 rounded-[3rem] border border-white/5 bg-slate-900/40 backdrop-blur-2xl group hover:border-pink-500/20 mb-20"
      >
        <div className="flex flex-col md:flex-row gap-10">
          <div className="md:w-[45%] rounded-[2.5rem] p-4 border border-white/10 bg-black overflow-hidden flex items-center">
            <img src={argusBanner} alt="Argus Scanner" className="w-full h-auto object-contain rounded-xl opacity-90 group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="md:w-[55%] flex flex-col justify-center">
            <div className="flex justify-between items-center mb-4">
               <span className="text-pink-500 text-[10px] font-bold uppercase tracking-[0.4em]">Vulnerability Framework</span>
               <span className="text-[10px] text-emerald-500 font-mono">SEC_01.DEPLOYED</span>
            </div>
            <h3 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase leading-tight transition-colors group-hover:text-pink-400">Argus-Eye</h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              Automated web penetration testing orchestrator. Precisely detects 9 critical vulnerabilities including XSS and SQLi with custom WAF bypass logic.
            </p>
            <div className="flex flex-wrap gap-2.5 mb-10">
              {["Bash", "Linux", "OWASP", "Automation"].map(t => (
                <span key={t} className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-lg text-[10px] font-bold text-gray-500 uppercase tracking-widest transition-all group-hover:text-white group-hover:border-pink-500/30">{t}</span>
              ))}
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-white font-bold text-[11px] uppercase tracking-[0.2em] group/btn">
              View Detailed Technical Report
              <span className="w-10 h-[1px] bg-pink-500 group-hover/btn:w-16 transition-all duration-500"></span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* --- Tier 2 & 3 Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20 items-stretch">
        
        {/* BOOKVERSE */}
        <motion.div 
          whileHover={{ y: -10 }}
          className="md:col-span-8 bg-slate-900/40 border border-white/5 p-8 md:p-12 rounded-[3rem] relative overflow-hidden group flex flex-col gap-10"
        >
          <div className="rounded-[2rem] p-4 border border-white/10 bg-black shadow-inner overflow-hidden flex items-center group-hover:border-pink-500/50 transition-colors">
            <img 
              src={bookverseThumb} 
              alt="BookVerse Dashboard" 
              className="w-full h-auto max-h-[300px] object-cover rounded-xl opacity-90 group-hover:opacity-100 transition-all duration-500"
            />
          </div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-pink-500 text-[9px] font-bold uppercase tracking-[0.4em] mb-3 block">CS50 Final Project</span>
                  <h3 className="text-4xl font-black mb-3 tracking-tighter transition-colors group-hover:text-pink-400">BookVerse</h3>
                </div>
                <div className="flex gap-2">
                    {["Python", "Flask", "SQL"].map(t => (
                      <span key={t} className="text-[9px] font-bold text-white/40 uppercase tracking-tighter border border-white/10 px-2 py-1 rounded">{t}</span>
                    ))}
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-10 max-w-2xl leading-relaxed">
                A sophisticated web application for library management. Features user authentication, database persistence, personalized reading lists, and a dynamic interface.
              </p>
            </div>
            <a href="https://github.com/me50/shiza2-p/tree/cs50/problems/2025/x/project" target="_blank" rel="noreferrer" className="text-white font-bold text-[10px] uppercase tracking-widest border-b border-pink-500 pb-1 w-fit transition-colors group-hover:border-white">Explore Codebase</a>
          </div>
        </motion.div>

        {/* LITTLE LEMON */}
        <motion.div 
          whileHover={{ y: -10 }}
          className="md:col-span-4 bg-slate-900/40 border border-white/5 p-8 md:p-12 rounded-[3rem] flex flex-col group transition-all"
        >
          <div className="relative z-10 flex flex-col h-full">
            <div className="mb-auto">

              <div className="w-32 h-14 bg-white rounded-xl p-3 flex items-center justify-center mb-8 border border-white/10 group-hover:border-pink-500/50 transition-colors shadow-inner">
                <img 
                  src={littleLemonLogo} 
                  alt="Little Lemon Logo" 
                  className="w-full h-full object-contain"
                />
              </div>

              <span className="text-pink-500 text-[9px] font-bold uppercase tracking-[0.4em] mb-4 block">Frontend Engineering</span>
              <h3 className="text-3xl font-black mb-6 tracking-tighter leading-tight transition-colors group-hover:text-pink-400">Little Lemon Reservation</h3>
              <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
                Responsive reservation system built with React, focusing on component-driven architecture and state management.
              </p>
            </div>

            <a href="https://github.com/shiza2-p/My-little-lemon-Restaurant" target="_blank" rel="noreferrer" className="text-white font-bold text-[10px] uppercase tracking-widest border-b border-pink-500 pb-1 mt-8 w-fit transition-colors group-hover:border-white">View GitHub</a>
          </div>
        </motion.div>
      </div>

      {/* --- Tier 4: UI GALLERY --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-[2.5rem] border border-white/5 bg-slate-900/10 hover:bg-slate-900/30 transition-all hover:border-pink-500/10 hover:shadow-2xl hover:shadow-pink-500/5 group/gallery">
          <p className="text-pink-500 font-mono text-[9px] mb-2 uppercase group-hover/gallery:animate-pulse">Interface Clone</p>
          <h4 className="text-xl font-bold italic">Netflix.UI</h4>
          <p className="text-gray-500 text-xs mt-3 italic">Pixel-perfect replication of streaming interfaces.</p>
        </div>
        <div className="p-8 rounded-[2.5rem] border border-white/5 bg-slate-900/10 hover:bg-slate-900/30 transition-all hover:border-pink-500/10 hover:shadow-2xl hover:shadow-pink-500/5 group/gallery">
          <p className="text-pink-500 font-mono text-[9px] mb-2 uppercase group-hover/gallery:animate-pulse">Commercial UI</p>
          <h4 className="text-xl font-bold italic">Bistro Branding</h4>
          <p className="text-gray-500 text-xs mt-3 italic">Custom frontend solutions for local businesses.</p>
        </div>
        <div className="flex items-center justify-center p-8 rounded-[2.5rem] border border-dashed border-white/10 opacity-40 hover:opacity-80 transition-opacity">
           <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40">Deployment.Pending</span>
        </div>
      </div>

    </section>
  );
}