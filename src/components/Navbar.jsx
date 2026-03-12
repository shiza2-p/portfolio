export default function Navbar() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: 'Home', href: '#' }, 
    { name: 'About', href: '#about' }, 
    { name: 'Skills', href: '#skills' }, 
    { name: 'Projects', href: '#projects' }, 
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-6 backdrop-blur-md border-b border-white/5 bg-slate-950/60">
      
      <h1 
        onClick={scrollToTop}
        className="text-2xl font-black tracking-[0.2em] text-white uppercase hover:text-pink-500 transition-colors cursor-pointer"
      >
        SHIZA<span className="text-pink-500">.</span>
      </h1>

      {/* NAVIGATION LINKS */}
      <ul className="hidden md:flex gap-12 text-[11px] font-bold tracking-[0.3em] uppercase text-gray-400">
        {navLinks.map((item) => (
          <li key={item.name} className="relative group">
            <a 
              href={item.href} 
              className="hover:text-pink-500 cursor-pointer transition-all duration-300"
            >
              {item.name}
            </a>
            <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </li>
        ))}
      </ul>

      <a href="#contact">
        <button className="hidden md:block border-2 border-pink-500/50 text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-pink-500 hover:border-pink-500 transition-all active:scale-95">
          Let's Talk
        </button>
      </a>
    </nav>
  );
}