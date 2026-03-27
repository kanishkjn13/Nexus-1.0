import { Sidebar } from './components/Sidebar';
import { HeroSection } from './components/HeroSection';
import { DashboardCards } from './components/DashboardCards';
import { TopNav } from './components/TopNav';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#f8f6fb] dark:bg-[#190019] bg-gradient-to-br from-[#f8f6fb] via-[#f0ebf6] to-[#e8e3f0] dark:from-[#190019] dark:via-[#2B124C] dark:to-[#522B5B] font-sans transition-colors duration-500 overflow-x-hidden relative selection:bg-purple-200 dark:selection:bg-[#854F6C]/50">
      
      {/* Decorative Orbs */}
      <div className="absolute top-[-5%] left-[5%] w-[40vw] h-[40vw] bg-purple-200/20 dark:bg-[#522B5B]/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-purple-300/20 dark:bg-[#854F6C]/20 rounded-full blur-[120px] pointer-events-none"></div>

      <Sidebar />
      
      <div className="ml-[240px] px-10 pb-12 pr-12 min-h-screen relative z-10 flex flex-col max-w-[1600px] mx-auto">
        <TopNav />
        
        <main className="flex-1 mt-6">
          <HeroSection />
          <DashboardCards />
        </main>
      </div>
    </div>
  );
}
