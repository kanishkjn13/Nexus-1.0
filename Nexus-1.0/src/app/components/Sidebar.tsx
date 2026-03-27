import { Home, Trophy, Target, GraduationCap, MessageSquare, Settings, LogOut, Sun, Moon, Bell, Zap } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function Sidebar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-[240px] fixed left-0 top-0 h-screen flex flex-col items-center py-6 bg-transparent z-50">
      <div className="bg-[#190019] rounded-[32px] w-[200px] h-[calc(100vh-48px)] flex flex-col py-8 justify-between shadow-2xl shadow-black/60 border border-white/5 transition-colors duration-300">
        
        {/* Top Section */}
        <div className="flex flex-col gap-6 w-full px-6">
          {/* Logo Mark */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#522B5B] to-[#854F6C] shadow-lg shadow-purple-900/40 flex items-center justify-center">
               <Zap className="w-5 h-5 text-[#FBE4D8] z-10" />
            </div>
            <span className="text-[#FBE4D8] font-extrabold text-[20px] tracking-tight">Nexus.</span>
          </div>
          
          {/* Nav Items */}
          <div className="w-full flex items-center gap-4 text-[#FBE4D8] cursor-pointer relative py-3 group">
            <div className="bg-[#522B5B]/30 absolute inset-0 rounded-[12px] -mx-4 px-4 translate-x-2 w-[calc(100%+8px)]"></div>
            <div className="absolute left-[-24px] w-1.5 h-6 bg-[#DFB6B2] rounded-r-full"></div>
            <Home className="w-[20px] h-[20px] z-10 group-hover:scale-110 transition-transform" />
            <span className="z-10 font-bold text-[15px]">Home</span>
          </div>
          
          <div className="w-full flex items-center gap-4 text-[#DFB6B2]/50 hover:text-[#FBE4D8] transition-colors cursor-pointer py-3 group">
            <Trophy className="w-[20px] h-[20px] group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-[15px]">Challenges</span>
          </div>
          
          <div className="w-full flex items-center gap-4 text-[#DFB6B2]/50 hover:text-[#FBE4D8] transition-colors cursor-pointer py-3 group">
            <Target className="w-[20px] h-[20px] group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-[15px]">Progress</span>
          </div>
          
          <div className="w-full flex items-center gap-4 text-[#DFB6B2]/50 hover:text-[#FBE4D8] transition-colors cursor-pointer py-3 group">
            <GraduationCap className="w-[20px] h-[20px] group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-[15px]">Courses</span>
          </div>
          
          <div className="w-full flex items-center gap-4 text-[#DFB6B2]/50 hover:text-[#FBE4D8] transition-colors cursor-pointer py-3 group">
            <MessageSquare className="w-[20px] h-[20px] group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-[15px]">Messages</span>
          </div>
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

          <div className="w-full flex items-center gap-4 text-[#DFB6B2]/50 hover:text-[#FBE4D8] transition-colors cursor-pointer py-2">
            <Settings className="w-[20px] h-[20px]" />
            <span className="font-semibold text-[15px]">Settings</span>
          </div>
          <div className="w-full flex items-center gap-4 text-[#854F6C]/70 hover:text-[#854F6C] transition-colors cursor-pointer py-2">
            <LogOut className="w-[20px] h-[20px]" />
            <span className="font-semibold text-[15px]">Log Out</span>
          </div>
        </div>
      </div>
    </div>
  );
}
