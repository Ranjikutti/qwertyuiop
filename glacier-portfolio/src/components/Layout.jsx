import { Outlet } from 'react-router-dom';
import TopAppBar from './TopAppBar';
import BottomNavBar from './BottomNavBar';

export default function Layout() {
  return (
    <div className="relative min-h-screen">
      <TopAppBar />
      
      {/* Background Atmospheric Effect */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tertiary/5 blur-[120px] rounded-full"></div>
      </div>

      {/* Main Content Area */}
      <Outlet />

      <BottomNavBar />
    </div>
  );
}
