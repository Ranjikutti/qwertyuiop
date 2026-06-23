import { useState, useEffect } from 'react';

export default function TopAppBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/10 shadow-[0_0_30px_rgba(125,211,252,0.05)] transition-colors duration-300 ${scrolled ? 'bg-surface-container/80' : 'bg-surface-container/60'}`}>
      <div className="flex justify-between items-center px-6 h-16 w-full">
        <div className="flex items-center gap-2 active:scale-95 transition-transform hover:opacity-80 cursor-pointer">
          <span className="material-symbols-outlined text-primary text-2xl">blur_on</span>
          <h1 className="text-xl font-bold tracking-tighter text-primary bg-clip-text font-headline">GLACIER</h1>
        </div>
        <button className="active:scale-95 transition-transform hover:opacity-80">
          <span className="material-symbols-outlined text-on-surface-variant text-2xl">account_circle</span>
        </button>
      </div>
    </header>
  );
}
