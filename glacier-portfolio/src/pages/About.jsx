import React from 'react';

export default function About() {
  return (
    <main className="relative z-10 pt-24 pb-32 px-6 max-w-2xl mx-auto space-y-12">
      {/* Hero Section: Headshot & Identity */}
      <section className="flex flex-col items-center text-center space-y-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-tertiary rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative w-32 h-32 rounded-full border-2 border-primary/20 overflow-hidden glass-panel p-1">
            <img 
              className="w-full h-full object-cover rounded-full" 
              alt="Portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQDxWGsUS7-E7ptDb9vEH0Bv9xdpwKFGydtud0Fr7PF_I0Ly_bWelXTVgCthUrdFebWuwIFEgEHPMdSTUZ_IMLMD24abK2lIYKutilK3pdU_w5O3sxeSSgIAm9UZS7V-1d59m85YmqoNhsiu2zFyi6W4X5EmXKLtxTKGCmi1Qz-9kSBEUTiPXsiTDOa9KK7i9jRv6E8KdIvshNJMwQvTuN0IKB8sgHcomEXWs9Cx5lgpTi3Sx3gTKr5eAsuyV-JHQ8Bx0yvYZ1jyk" 
            />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight font-headline text-on-surface">Alex Thorne</h2>
          <p className="text-primary font-medium tracking-wide text-sm uppercase">Senior Product Designer</p>
        </div>
      </section>

      {/* Bento Section: My Story */}
      <section className="glass-panel rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <span className="material-symbols-outlined text-sm">auto_awesome</span>
          <span className="text-xs font-bold tracking-widest uppercase">My Story</span>
        </div>
        <p className="text-on-surface-variant leading-relaxed font-body">
          I craft digital experiences that bridge the gap between complex technology and human intuition. Based in the ethereal landscape of the Pacific Northwest, my work is inspired by the clarity and precision of glacial formations. 
          <br/><br/>
          With over 8 years of experience, I specialize in building scalable design systems and high-fidelity prototypes that push the boundaries of glassmorphism and modern UI depth.
        </p>
      </section>

      {/* Skill Chips: Horizontal Scroll */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-on-surface/80 px-1">Tech & Tools</h3>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 snap-x">
          <div className="snap-center flex-shrink-0 px-5 py-2 rounded-full glass-elevated border border-primary/20 text-sm font-medium text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-xs">category</span> Figma
          </div>
          <div className="snap-center flex-shrink-0 px-5 py-2 rounded-full glass-panel border border-white/5 text-sm font-medium text-on-surface-variant flex items-center gap-2 transition-colors hover:border-primary/50">
            <span className="material-symbols-outlined text-xs">code</span> React
          </div>
          <div className="snap-center flex-shrink-0 px-5 py-2 rounded-full glass-panel border border-white/5 text-sm font-medium text-on-surface-variant flex items-center gap-2 transition-colors hover:border-primary/50">
            <span className="material-symbols-outlined text-xs">css</span> Tailwind
          </div>
          <div className="snap-center flex-shrink-0 px-5 py-2 rounded-full glass-panel border border-white/5 text-sm font-medium text-on-surface-variant flex items-center gap-2 transition-colors hover:border-primary/50">
            <span className="material-symbols-outlined text-xs">deployed_code</span> Framer
          </div>
          <div className="snap-center flex-shrink-0 px-5 py-2 rounded-full glass-panel border border-white/5 text-sm font-medium text-on-surface-variant flex items-center gap-2 transition-colors hover:border-primary/50">
            <span className="material-symbols-outlined text-xs">animation</span> Three.js
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="glass-panel rounded-xl p-8 space-y-6">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-on-surface">Let's Connect</h3>
          <p className="text-on-surface-variant text-sm">Have a project in mind or just want to say hi?</p>
        </div>
        
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2 group">
            <label className="text-xs font-bold uppercase tracking-wider text-primary/70 px-1 transition-colors group-focus-within:text-primary">Name</label>
            <input 
              type="text" 
              placeholder="Your full name" 
              className="w-full bg-surface-container-low/50 border border-white/10 rounded-lg px-4 py-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>
          <div className="space-y-2 group">
            <label className="text-xs font-bold uppercase tracking-wider text-primary/70 px-1 transition-colors group-focus-within:text-primary">Email</label>
            <input 
              type="email" 
              placeholder="hello@example.com" 
              className="w-full bg-surface-container-low/50 border border-white/10 rounded-lg px-4 py-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>
          <div className="space-y-2 group">
            <label className="text-xs font-bold uppercase tracking-wider text-primary/70 px-1 transition-colors group-focus-within:text-primary">Message</label>
            <textarea 
              rows="4" 
              placeholder="Tell me about your vision..." 
              className="w-full bg-surface-container-low/50 border border-white/10 rounded-lg px-4 py-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
            ></textarea>
          </div>
          <button className="w-full py-4 rounded-lg bg-primary/10 border border-primary/30 text-primary font-bold tracking-wide hover:bg-primary/20 active:scale-[0.98] transition-all flex justify-center items-center gap-2 group">
            Send Message
            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">send</span>
          </button>
        </form>
      </section>

      {/* Social Footer Links */}
      <footer className="flex justify-center gap-8 py-8">
        <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">language</span>
        </a>
        <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">terminal</span>
        </a>
        <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">photo_camera</span>
        </a>
      </footer>
    </main>
  );
}
