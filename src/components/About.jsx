import { motion } from "framer-motion";

export default function About() {
  const skills = [
    { category: "Security", items: ["Pen-Testing", "WAF Bypass", "Bash Scripting", "Linux Admin"] },
    { category: "Frontend", items: ["React.js", "Tailwind CSS", "Framer Motion", "UX Design"] },
    { category: "Backend", items: ["Python", "Flask", "SQL / PostgreSQL", "REST APIs"] },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-32 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[120px] -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* LEFT: NARRATIVE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-pink-500 text-[11px] font-bold tracking-[0.4em] uppercase mb-4 block italic">
            The Philosophy
          </span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-tight">
            I build systems that <span className="text-pink-500 italic">stand</span> the test of force.
          </h2>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed max-w-xl">
            <p>
              My journey started in the trenches of <span className="text-white font-medium">Cybersecurity</span>, where I developed 
              <span className="italic text-pink-400"> Argus-Eye</span>—a framework designed to automate the detection of web vulnerabilities. 
              Understanding how to break code taught me exactly how to build it better.
            </p>
            <p>
              Today, I merge that security-first mindset with <span className="text-white font-medium">Full-Stack Development</span>. 
              Whether I'm architecting a complex database for <span className="text-white font-medium">BookVerse</span> or crafting high-end 
              UIs in React, my goal is always the same: Performance, Scalability, and impenetrable Logic.
            </p>
          </div>
        </motion.div>

        {/* RIGHT: SKILL MATRIX */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 gap-6 scroll-mt-32"
        >
          {skills.map((skillGroup, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-[2.5rem] border border-white/5 bg-slate-900/20 backdrop-blur-sm group hover:border-pink-500/30 transition-all duration-500"
            >
              <h4 className="text-pink-500 text-xs font-bold uppercase tracking-[0.3em] mb-6">
                {skillGroup.category}
              </h4>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                  <span 
                    key={skill}
                    className="px-5 py-2 rounded-xl bg-white/5 border border-white/5 text-sm font-medium text-gray-300 group-hover:text-white group-hover:bg-pink-500/10 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
          
          {/* Status Card */}
          <div className="mt-4 p-6 border-l-2 border-pink-500 bg-pink-500/5 italic text-gray-400 text-sm">
            "Currently exploring the intersection of AI-driven security automation and React server components."
          </div>
        </motion.div>

      </div>
    </section>
  );
}