import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Intelligence & Data",
    skills: ["Supervised Learning", "Unsupervised Learning", "Neural Networks", "Python", "Pandas"],
    className: "md:col-span-2 bg-indigo-500/5 border-indigo-500/20",
    description: "Architecting predictive models and handling complex data structures. I develop end-to-end ML pipelines that transform raw data into intelligence.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-indigo-400">
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <path d="M5 16v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
        <path d="M12 8v2" />
      </svg>
    )
  },
  {
    title: "Security Engineering",
    skills: ["Vulnerability Frameworks", "OWASP Top 10", "Bash", "Network Security"],
    className: "md:col-span-1 bg-pink-500/5 border-pink-500/20",
    description: "Developing custom automated frameworks to identify and mitigate critical vulnerabilities.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-pink-400">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    )
  },
  {
    title: "Low-Level Systems",
    className: "md:col-span-1 bg-emerald-500/5 border-emerald-500/20",
    skills: ["Assembly", "C", "Java (DSA)", "Memory"],
    description: "Engineering close to the metal, optimizing memory usage and understanding underlying hardware execution.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-emerald-400">
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    )
  },
  {
    title: "Modern Web Stack",
    skills: ["React", "Tailwind CSS", "JavaScript ES6+", "Vite"],
    className: "md:col-span-2 bg-slate-800/40 border-white/10",
    description: "Building fast, aesthetic, and highly responsive digital interfaces with a focus on scalable React architecture.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-slate-300">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    )
  }
];

export default function Skills() {
  return (
    <section id="skills" className="pt-24 pb-24 px-6 md:px-32 bg-slate-950 text-white overflow-hidden scroll-mt-32">
      
      <div className="flex flex-col mb-16 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-pink-500 text-[10px] font-bold tracking-[0.4em] uppercase mb-4 italic"
        >
          Technical Mastery & Specialization
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-black tracking-tighter leading-none"
        >
          What I <span className="text-pink-500 font-light italic uppercase px-1">actually</span> do.
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`group relative p-8 rounded-[2.5rem] border backdrop-blur-md hover:shadow-2xl hover:shadow-pink-500/5 transition-all duration-500 flex flex-col justify-between overflow-hidden min-h-[320px] ${category.className}`}
          >
            <div className="absolute top-8 left-8 w-12 h-12 bg-white/5 rounded-full blur-xl group-hover:bg-pink-500/20 transition-colors duration-500"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div className="group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500">
                  {category.icon}
                </div>
                <div className="px-3 py-1 rounded-full border border-white/5 text-[8px] font-mono text-white/30 uppercase tracking-[0.2em] group-hover:text-pink-500 transition-all">
                  LVL_0{index + 1}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-pink-400 transition-colors">
                {category.title}
              </h3>
              
              <p className="text-sm text-gray-400 leading-relaxed mb-6 opacity-80 max-w-[90%]">
                {category.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 relative z-10">
              {category.skills.map((skill) => (
                <span 
                  key={skill} 
                  className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-white/5 text-[9px] font-bold uppercase tracking-widest text-gray-500 group-hover:border-pink-500/40 group-hover:text-white transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}