import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-32 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            className="text-pink-500 text-[11px] font-bold tracking-[0.4em] uppercase mb-4 block italic"
          >
            Connection
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter italic">
            Get in <span className="text-pink-500 not-italic">Touch.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* LEFT: THE FORM */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-slate-900/40 border border-white/5 p-8 md:p-12 rounded-[3rem] backdrop-blur-xl"
          >
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Name</label>
                  <input type="text" placeholder="Your Name" className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-pink-500/50 transition-all text-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Email</label>
                  <input type="email" placeholder="email@example.com" className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-pink-500/50 transition-all text-sm" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2">Message</label>
                <textarea rows="5" placeholder="Let's build (or break) something together..." className="bg-white/5 border border-white/10 rounded-[2rem] px-6 py-4 outline-none focus:border-pink-500/50 transition-all text-sm resize-none"></textarea>
              </div>
              <button className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold py-5 rounded-2xl text-[11px] uppercase tracking-[0.3em] transition-all shadow-lg shadow-pink-500/20 active:scale-95">
                Establish Connection
              </button>
            </form>
          </motion.div>

          {/* RIGHT: COORDINATES */}
          <div className="flex flex-col justify-between py-8">
            <div className="space-y-12">
              <div>
                <h4 className="text-pink-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">Digital Presence</h4>
                <div className="flex flex-col gap-4">
                  <a 
                    href="https://github.com/shiza2-p" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-2xl font-bold hover:text-pink-500 transition-colors"
                  >
                    GitHub
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/shiza-61777b370" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-2xl font-bold hover:text-pink-500 transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-pink-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">Email Directly</h4>
                {/* Clickable mailto link */}
                <a 
                  href="mailto:shizatalpur0@gmail.com" 
                  className="text-2xl font-bold hover:text-pink-500 transition-colors block"
                >
                  shizatalpur0@gmail.com
                </a>
              </div>
            </div>

            {/* A clean footer note */}
            <div className="pt-12 border-t border-white/5">
              <p className="text-gray-500 text-xs leading-relaxed uppercase tracking-widest">
                Based in Pakistan <br />
                Available for worldwide <span className="text-white italic">collaboration.</span>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}