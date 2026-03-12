import { motion } from "framer-motion";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-6 md:px-32 bg-slate-950 border-t border-white/5 text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* LEFT: BRANDING & STATUS */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
              System Active • 2026 Edition
            </span>
          </div>
          <p className="text-sm text-gray-500 font-medium">
            Designed & Developed by <span className="text-white">Shiza</span>
          </p>
        </div>

        {/* CENTER: QUICK LINKS */}
        <div className="flex gap-8">
          <button 
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-2"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-pink-500 group-hover:-translate-y-1 transition-transform">
              Back to Top
            </span>
            <div className="w-12 h-[1px] bg-white/10 group-hover:bg-pink-500 transition-colors" />
          </button>
        </div>

        {/* RIGHT: COPYRIGHT & TECH */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="flex gap-4 text-[10px] font-bold text-gray-600 uppercase tracking-widest">
            <span>React</span>
            <span>Framer Motion</span>
            <span>Tailwind</span>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-tighter">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}