export default function Home() {
  return (
    <main className="relative z-10 pt-24 pb-32 px-6 max-w-lg mx-auto">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mb-12">
        <div className="relative mb-8">
          <div className="w-32 h-32 rounded-full border-2 border-primary/20 p-1 glow-soft">
            <img 
              className="w-full h-full object-cover rounded-full" 
              alt="Profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsX8UDJtg19j7tnVZI5uFE4O4sQYOOlaSPkrJqx98X1_NzFG7Y-2eXKXLjkz2pMd9ih5Rf6xD3BquL7T_8jbrjcxqaL8NKaN0EnDAKT5R2jKe-73SJYGcpTSHFaRTyVEAV4RAKxMPUQQbErvTET01_e6tq-0JEZuJ0oGcA0qzROQhVYK4ALjTiG8_REMN_O7stgjhJ2Mhz5Wxa40EkuF0uyr9sgTHz9TnYKi6pQiEj8LP2oWIym1yz6_L3Ziyom4WHeD-mU3A_iSE"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 glass-panel p-2 rounded-full border border-primary/30">
            <span className="material-symbols-outlined text-primary text-sm filled">verified</span>
          </div>
        </div>
        
        <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight font-display">
          Hello, I'm <span className="text-primary text-glow">Alex Rivers</span>
        </h1>
        
        <p className="text-on-surface-variant text-lg font-medium leading-relaxed mb-8">
          Crafting digital experiences through <span className="text-on-surface">minimalist code</span> and <span className="text-on-surface">glass-inspired</span> design.
        </p>
        
        <div className="flex flex-col w-full gap-4">
          <button className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/40 py-4 px-8 rounded-xl font-bold text-lg transition-all active:scale-95 glow-soft flex items-center justify-center gap-2 group">
            View Work
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
          <button className="glass-panel text-on-surface py-4 px-8 rounded-xl font-semibold text-lg transition-all active:scale-95 hover:bg-white/5 border border-white/10">
            Contact Me
          </button>
        </div>
      </section>

      {/* Bento Layout / Featured Cards */}
      <div className="grid grid-cols-2 gap-4 mb-12">
        {/* Core Skill Card */}
        <div className="col-span-2 glass-panel p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-primary/40 transition-colors">
          <div>
            <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">Expertise</p>
            <h3 className="text-xl font-bold text-on-surface">Full-Stack Design</h3>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-primary">auto_awesome</span>
          </div>
        </div>

        {/* Mini Stat Card */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <span className="material-symbols-outlined text-tertiary mb-4">speed</span>
          <div>
            <p className="text-2xl font-bold text-on-surface">40+</p>
            <p className="text-xs text-on-surface-variant uppercase font-semibold">Projects</p>
          </div>
        </div>

        {/* Mini Stat Card */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <span className="material-symbols-outlined text-primary mb-4">history_edu</span>
          <div>
            <p className="text-2xl font-bold text-on-surface">5 yrs</p>
            <p className="text-xs text-on-surface-variant uppercase font-semibold">Experience</p>
          </div>
        </div>

        {/* Floating Image Card */}
        <div className="col-span-2 relative overflow-hidden rounded-2xl h-48 group cursor-pointer">
          <div 
            className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" 
            style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBizFyFb4NSnSpyG8CW-EQeKfDkRsWTciNmOoU1S9MlVIK4tu1EFdEkPCdmZWfT27sK_UjdeSXKCFMljkehpRgtUybqXo1OrdHGH35jNSt2n1yMzkwoSldD1FZafjuRvpBz5aSghc7_MVkc3b9k-imTU6VFFoq1A_ZMLdO3GjiOsfkEvzqeKT3MwqexwpRD6rBoG9L4i4F7wsq4u9kfJIFJWhevlVD62LxscHJgUA8-O8GPb-UBe2ixac-JJGWGMIicIDfwEpBYpok')"}}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
          <div className="absolute bottom-4 left-6">
            <p className="text-sm font-bold text-white/90">Latest Case Study</p>
            <h4 className="text-lg font-bold text-white">Project Crystal</h4>
          </div>
          <div className="absolute top-4 right-4 glass-panel-elevated p-2 rounded-full border border-white/20">
            <span className="material-symbols-outlined text-white text-sm">open_in_new</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Scroller Hint */}
      <div className="flex flex-col items-center gap-4 opacity-70">
        <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Powered By</p>
        <div className="flex gap-6 grayscale contrast-125 opacity-50">
          <span className="material-symbols-outlined text-2xl">javascript</span>
          <span className="material-symbols-outlined text-2xl">html</span>
          <span className="material-symbols-outlined text-2xl">css</span>
          <span className="material-symbols-outlined text-2xl">deployed_code</span>
        </div>
      </div>
    </main>
  );
}
