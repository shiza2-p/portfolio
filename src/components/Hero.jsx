import { motion } from "framer-motion";

export default function Hero() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    },
  };

  return (
    // Added id="home" here
    <section id="home" className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-10 md:px-32 pt-20 pb-20 bg-slate-950 text-white overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-[-5%] right-[-5%] w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />

      {/* LEFT SIDE: CONTENT */}
      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="visible"
        className="max-w-2xl z-10"
      >
        <motion.div variants={itemVars} className="flex items-center gap-3 mb-6">
          <div className="h-[1px] w-8 bg-pink-500"></div>
          <span className="text-pink-400 text-[10px] font-bold tracking-[0.4em] uppercase">
            CS Student & Developer
          </span>
        </motion.div>

        <motion.h1 
          variants={itemVars}
          className="text-7xl md:text-9xl font-black leading-[0.9] mb-8 tracking-tighter"
        >
          <span className="block text-white/50 text-2xl md:text-3xl font-light tracking-[0.2em] uppercase mb-4 not-italic">
            Hello, I'm
          </span>
          SHIZA<span className="text-pink-500 animate-pulse">.</span>
        </motion.h1>

        <motion.p 
          variants={itemVars}
          className="text-gray-400 text-base md:text-lg mb-10 leading-relaxed max-w-md font-light border-l-2 border-white/5 pl-6"
        >
          I bridge the gap between <span className="text-white">clean code</span> and 
          <span className="text-white"> elegant design</span>. Specializing in building 
          modern web applications with React.
        </motion.p>

        <motion.div variants={itemVars} className="flex items-center gap-8">
          
          {/* NAVIGATION LINK ADDED HERE */}
          <a href="#projects">
            <button className="bg-white text-black hover:bg-pink-500 hover:text-white transition-all duration-300 px-8 py-3.5 rounded-full font-bold text-xs tracking-widest uppercase shadow-xl active:scale-95">
              View Projects
            </button>
          </a>
          
          <a href="/resume.pdf" download className="group text-white/50 hover:text-pink-500 transition-colors font-bold text-xs tracking-widest uppercase flex items-center gap-2">
            Download CV
            <span className="group-hover:translate-y-1 transition-transform">↓</span>
          </a>
        </motion.div>
      </motion.div>

      {/* RIGHT SIDE: IMAGE */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative mt-16 md:mt-0"
      >
        <div className="relative z-10 w-64 h-80 md:w-[380px] md:h-[480px]">
          <div className="absolute inset-0 border border-white/10 rounded-2xl translate-x-4 translate-y-4 -z-10 transition-transform duration-500"></div>
          
          <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/20">
            <img
              src="https://images.unsplash.com/photo-1551033406-611cf9a28f67"
              alt="Shiza"
              className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 hover:scale-105 transition-all duration-700"
            />
          </div>
        </div>
      </motion.div>

    </section>
  );
}