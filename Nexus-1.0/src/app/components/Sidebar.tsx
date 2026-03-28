import { Home, Trophy, Target, GraduationCap, MessageSquare, Settings, LogOut, Sun, Moon, Bell, Zap } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const navItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'challenges', icon: Trophy, label: 'Challenges' },
  { id: 'progress', icon: Target, label: 'Progress' },
  { id: 'courses', icon: GraduationCap, label: 'Courses' },
  { id: 'messages', icon: MessageSquare, label: 'Messages' }
];

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

export function Sidebar({ activeView, onNavigate, onLogout }: SidebarProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-[240px] fixed left-0 top-0 h-screen flex flex-col items-center py-6 bg-transparent z-50">
      <div className="bg-[#190019] rounded-[32px] w-[200px] h-[calc(100vh-48px)] flex flex-col py-8 justify-between shadow-2xl shadow-black/60 border border-white/5 transition-colors duration-300 overflow-y-auto no-scrollbar">
        
        {/* Top Section */}
        <div className="flex flex-col gap-2 w-full px-4">
          {/* Logo Mark */}
          <div className="flex items-center gap-3 mb-8 px-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-900/40 flex items-center justify-center group-hover:rotate-12 transition-transform">
               <Zap className="w-6 h-6 text-white z-10" />
            </div>
            <span className="text-[#FBE4D8] font-black text-[22px] tracking-tight group-hover:text-cyan-400 transition-colors">Proofly.</span>
          </div>
          
          {/* Nav Items */}
          {navItems.map(({ id, icon: Icon, label }) => {
            const isActive = activeView === id;
            return (
              <div 
                key={id} 
                onClick={() => onNavigate(id)}
                className={`w-full flex items-center gap-4 text-[#FBE4D8] hover:text-[#FBE4D8] transition-all cursor-pointer relative py-3 px-3 rounded-[12px] group overflow-hidden ${isActive ? 'bg-white/5 shadow-[0_0_20px_rgba(255,255,255,0.03)]' : 'text-[#DFB6B2]/50'}`}
              >
                {isActive && (
                  <div className="absolute left-[-2px] w-1 h-6 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                )}
                <Icon className={`w-[20px] h-[20px] z-10 group-hover:scale-110 transition-transform ${isActive ? 'text-cyan-400' : 'text-inherit'}`} />
                <span className={`z-10 font-black text-[15px] ${isActive ? 'text-[#FBE4D8]' : 'text-inherit'}`}>{label}</span>
              </div>
            );
          })}
        </div>
        
        {/* Bottom Section */}
        <div className="flex flex-col gap-4 w-full px-6 border-t border-white/5 pt-6">
          <div className="flex items-center gap-2 mb-4">
            {mounted && (
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="flex-1 flex justify-center p-2 rounded-xl text-[#DFB6B2]/50 hover:text-[#FBE4D8] hover:bg-white/5 transition-all shadow-inner border border-white/5"
              >
                {theme === 'dark' ? <Sun size={18} strokeWidth={2.5} /> : <Moon size={18} strokeWidth={2.5} />}
              </button>
            )}

            <button className="relative flex-1 flex justify-center p-2 rounded-xl text-[#DFB6B2]/50 hover:text-[#FBE4D8] hover:bg-white/5 transition-all shadow-inner border border-white/5">
              <Bell size={18} strokeWidth={2.5} />
              <span className="absolute top-1 right-2 w-2 h-2 bg-gradient-to-br from-[#854F6C] to-[#DFB6B2] rounded-full animate-pulse"></span>
            </button>
          </div>

          <div 
            onClick={() => onNavigate('settings')}
            className={`w-full flex items-center gap-4 text-[#DFB6B2]/50 hover:text-[#FBE4D8] transition-colors cursor-pointer py-2 ${activeView === 'settings' ? 'text-[#FBE4D8]' : ''}`}
          >
            <Settings className="w-[20px] h-[20px]" />
            <span className="font-semibold text-[15px]">Settings</span>
          </div>
          <div 
            onClick={onLogout}
            className="w-full flex items-center gap-4 text-[#854F6C]/70 hover:text-[#854F6C] transition-colors cursor-pointer py-2 group"
          >
            <LogOut className="w-[20px] h-[20px] group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold text-[15px]">Log Out</span>
          </div>
        </div>
      </div>
    </div>
  );
}
