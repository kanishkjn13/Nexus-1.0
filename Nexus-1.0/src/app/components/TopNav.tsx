import { Bell, Search } from 'lucide-react';

export function TopNav() {
  return (
    <div className="flex justify-between items-center px-8 py-6 sticky top-0 bg-transparent z-40 hidden lg:flex">
      {/* Search Bar */}
      <div className="flex items-center gap-6 flex-1">
        <label className="flex items-center bg-white/40 dark:bg-[#2B124C]/40 backdrop-blur-md rounded-full px-5 py-2.5 border border-white/60 dark:border-white/10 shadow-sm focus-within:ring-2 ring-purple-400 dark:ring-[#522B5B] w-[320px] transition-all">
          <Search className="w-5 h-5 text-gray-400 dark:text-[#DFB6B2]/50 mr-3" />
          <input 
            type="text" 
            placeholder="Search courses, challenges..." 
            className="bg-transparent focus:outline-none placeholder:text-gray-400 dark:placeholder:text-[#DFB6B2]/30 text-[#362A4A] dark:text-[#FBE4D8] w-full text-[15px] font-medium" 
          />
        </label>
      </div>

      {/* Utilities */}
      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer group">
          <div className="bg-white/40 dark:bg-[#2B124C]/40 backdrop-blur-md p-3 rounded-full border border-white/60 dark:border-white/10 shadow-sm transition-all group-hover:scale-105">
            <Bell className="w-5 h-5 text-[#362A4A] dark:text-[#FBE4D8]" />
          </div>
          <span className="absolute top-0 right-0 w-[12px] h-[12px] bg-[#854F6C] rounded-full border-[2px] border-white dark:border-[#190019] translate-x-[2px] translate-y-[2px]"></span>
        </div>
        
        <div className="flex items-center gap-4 cursor-pointer hover:bg-white/20 dark:hover:bg-white/5 p-2 pr-4 rounded-full transition-all border border-transparent hover:border-white/40 dark:hover:border-white/10">
          <img src="https://i.pravatar.cc/150?img=1" alt="Emma Roberts" className="w-[42px] h-[42px] rounded-full object-cover border-[2.5px] border-white dark:border-[#2B124C] shadow-sm" />
          <div className="flex flex-col">
            <span className="font-extrabold text-[14px] leading-tight text-[#362A4A] dark:text-[#FBE4D8]">Emma Roberts</span>
            <span className="text-[12px] text-gray-500 dark:text-[#DFB6B2]/60 font-semibold tracking-wide uppercase">Premium Student</span>
          </div>
        </div>
      </div>
    </div>
  );
}
