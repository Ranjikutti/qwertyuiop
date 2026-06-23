import { NavLink } from 'react-router-dom';

export default function BottomNavBar() {
  const navItems = [
    { name: 'Intro', path: '/', icon: 'home_app_logo' },
    { name: 'Work', path: '/work', icon: 'grid_view' },
    { name: 'Details', path: '/details', icon: 'description' },
    { name: 'Info', path: '/about', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe bg-surface-container-lowest/60 border-t border-white/10 backdrop-blur-2xl rounded-t-xl shadow-[0_-10px_30px_rgba(0,0,0,0.3)]">
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center active:scale-90 transition-transform ${
              isActive
                ? 'text-primary bg-primary/10 rounded-xl px-4 py-1'
                : 'text-on-surface-variant/70 hover:text-primary/80 transition-colors'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span 
                className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}
              >
                {item.icon}
              </span>
              <span className="font-label text-xs font-medium mt-1">{item.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
