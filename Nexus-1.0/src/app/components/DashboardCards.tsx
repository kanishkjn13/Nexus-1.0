import { Trophy, Target, Zap, CheckCircle2, ChevronRight, MoreHorizontal, Gift, Link as LinkIcon } from 'lucide-react';

const NeumorphicCard = ({ children, className = "" }) => (
  <div className={`bg-white/40 dark:bg-[#2B124C]/40 backdrop-blur-xl rounded-[32px] border border-white/60 dark:border-white/10 shadow-sm dark:shadow-[8px_8px_16px_rgba(25,0,25,0.4),-4px_-4px_12px_rgba(82,43,91,0.2)] ${className}`}>
    {children}
  </div>
);

export function DashboardCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6 relative z-10 w-full">
      
      {/* Left Column (8 cols) */}
      <div className="col-span-1 lg:col-span-8 flex flex-col gap-10">
        
        {/* Row 1: Goals & Streak */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Your Goal Card */}
          <NeumorphicCard className="p-8 flex flex-col justify-between min-h-[240px]">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-[14px] font-extrabold text-gray-400 dark:text-[#DFB6B2]/40 uppercase tracking-widest mb-3">Your Goal</h3>
                <h2 className="text-[28px] font-black text-[#362A4A] dark:text-[#FBE4D8] leading-tight">Top 5%<br/>of Students</h2>
              </div>
              <div className="w-14 h-14 rounded-[18px] bg-white/60 dark:bg-[#2B124C]/60 border border-white/20 dark:border-white/5 shadow-sm flex items-center justify-center">
                <Trophy className="w-6 h-6 text-purple-600 dark:text-[#DFB6B2]" />
              </div>
            </div>
            
            <div className="mt-8">
              <div className="flex justify-between text-[#362A4A] dark:text-[#FBE4D8] text-[15px] font-extrabold mb-3">
                <span className="text-gray-400 dark:text-[#DFB6B2]/50">Progress</span>
                <span>72%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-black/40 rounded-full h-[12px] p-[2px]">
                <div className="bg-gradient-to-r from-[#DAB8FF] to-[#C9A0FF] dark:from-[#522B5B] dark:to-[#854F6C] h-full rounded-full w-[72%] relative flex items-center justify-end">
                  <div className="w-[18px] h-[18px] bg-white dark:bg-[#FBE4D8] rounded-full shadow-md mr-[-4px]"></div>
                </div>
              </div>
            </div>
          </NeumorphicCard>

          {/* Streak Card */}
          <NeumorphicCard className="p-8 flex flex-col justify-between min-h-[240px]">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-[14px] font-extrabold text-gray-400 dark:text-[#DFB6B2]/40 uppercase tracking-widest mb-3">Streak</h3>
                <div className="flex items-center gap-3">
                  <span className="px-4 py-1.5 bg-purple-100 dark:bg-[#854F6C]/20 text-purple-600 dark:text-[#DFB6B2] rounded-full font-extrabold text-[15px] border border-purple-200 dark:border-[#854F6C]/30">+ 30 XP</span>
                </div>
                <p className="text-gray-500 dark:text-[#DFB6B2]/60 font-bold text-[16px] mt-3">You've got this!</p>
              </div>
              <div className="w-14 h-14 rounded-[18px] bg-white/60 dark:bg-[#2B124C]/60 border border-white/20 dark:border-white/5 shadow-sm flex items-center justify-center">
                <Zap className="w-6 h-6 text-purple-600 dark:text-[#DFB6B2]" />
              </div>
            </div>
            
            <div className="flex justify-between items-center mt-6 w-full px-1">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => {
                const isMtoF = i >= 1 && i <= 5;
                const isToday = i === 5;
                return (
                  <div key={i} className={`flex flex-col items-center gap-2 ${isMtoF ? '' : 'opacity-40'}`}>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-[14px] transition-all
                      ${isMtoF 
                        ? (isToday ? 'bg-gradient-to-br from-[#DAB8FF] to-[#C9A0FF] dark:from-[#522B5B] dark:to-[#854F6C] text-white dark:text-[#FBE4D8] shadow-md transform scale-110 border-2 border-white dark:border-[#190019]' 
                                   : 'bg-gray-100 dark:bg-[#190019] text-gray-400 dark:text-[#DFB6B2] border border-white dark:border-white/5')
                        : 'bg-transparent text-gray-300 dark:text-[#DFB6B2]/60 font-semibold'}`
                    }>
                      {isMtoF && !isToday && <CheckCircle2 className="w-5 h-5 text-purple-400 dark:text-[#522B5B]" />}
                      {(isToday || !isMtoF) && <span>{day}</span>}
                    </div>
                  </div>
                )
              })}
            </div>
          </NeumorphicCard>
        </div>

        {/* Row 2: Continue Studying & Review */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Continue Studying */}
          <NeumorphicCard className="p-8 relative overflow-hidden flex flex-col">
            <div className="absolute -right-10 -top-10 w-48 h-48 bg-purple-200/30 dark:bg-[#522B5B]/30 rounded-full blur-2xl"></div>
            <h3 className="text-[14px] font-extrabold text-gray-400 dark:text-[#DFB6B2]/40 uppercase tracking-widest mb-6">Continue Studying</h3>
            
            <div className="bg-white/60 dark:bg-[#190019]/60 backdrop-blur-sm rounded-[24px] p-6 border border-white dark:border-white/5 shadow-sm flex-1 flex flex-col justify-between">
              <div className="flex gap-4 items-start mb-6">
                <div className="w-14 h-14 bg-purple-100 dark:bg-[#2B124C] rounded-2xl flex items-center justify-center text-[26px] border border-white/20 dark:border-white/5">
                  🧮
                </div>
                <div className="pt-1">
                  <h4 className="text-[18px] font-black text-[#362A4A] dark:text-[#FBE4D8] leading-tight mb-1">Discrete<br/>Mathematics</h4>
                  <p className="text-gray-400 dark:text-[#DFB6B2]/50 font-bold text-[13px] mt-2 tracking-wide uppercase">Earning 7 for Set Theory</p>
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-[#DAB8FF] to-[#C9A0FF] dark:from-[#522B5B] dark:to-[#854F6C] text-[#362A4A] dark:text-[#FBE4D8] font-extrabold text-[15px] py-4 rounded-xl shadow-md hover:scale-[0.98] transition-all flex justify-center items-center gap-2">
                Resume <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </NeumorphicCard>

          {/* Review & Reinforce */}
          <NeumorphicCard className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[14px] font-extrabold text-gray-400 dark:text-[#DFB6B2]/40 uppercase tracking-widest">Review & Reinforce</h3>
              <button className="text-gray-400 dark:text-[#DFB6B2]/40 hover:text-purple-600 dark:hover:text-[#FBE4D8] font-extrabold text-[13px] uppercase tracking-wider transition-colors">View All</button>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/20 shadow-sm group">
                <div className="mt-1">
                   <CheckCircle2 className="w-6 h-6 text-gray-300 dark:text-[#DFB6B2]/20 group-hover:text-purple-500 transition-colors" />
                </div>
                <div className="flex-1">
                  <h4 className="text-[15px] font-bold text-gray-400 dark:text-[#DFB6B2] opacity-40 line-through">Revise Chapter 5</h4>
                  <p className="text-gray-300 dark:text-[#DFB6B2]/30 font-semibold text-[13px] mt-0.5">OS Theory 207</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white/80 dark:bg-[#190019]/80 rounded-2xl border border-white/40 dark:border-white/5 shadow-md dark:shadow-[4px_4px_16px_rgba(0,0,0,0.4)] cursor-pointer transform hover:-translate-y-1 transition-transform relative">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl bg-purple-500 dark:bg-[#522B5B]"></div>
                <div className="mt-1 pl-1">
                   <div className="w-6 h-6 rounded-full border-[2.5px] border-purple-500 dark:border-[#522B5B] bg-white dark:bg-[#190019]"></div>
                </div>
                <div className="flex-1 relative">
                  <h4 className="text-[16px] font-extrabold text-[#362A4A] dark:text-[#FBE4D8] mb-1">Practice Set: Math Puzzles</h4>
                  <p className="text-gray-400 dark:text-[#DFB6B2]/60 font-semibold text-[13px] mb-4 tracking-wide">Discrete Math 301</p>
                  <button className="bg-purple-100 dark:bg-[#2B124C] hover:bg-purple-200 dark:hover:bg-[#522B5B] text-purple-700 dark:text-[#FBE4D8] font-extrabold px-5 py-2.5 rounded-[10px] text-[13px] transition-colors border border-white/20 shadow-sm">
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </NeumorphicCard>
        </div>
      </div>

      {/* Right Column (4 cols) */}
      <div className="col-span-1 lg:col-span-4 flex flex-col gap-10">
        
        {/* Today's Challenges */}
        <NeumorphicCard className="p-8">
           <h3 className="text-[14px] font-extrabold text-gray-400 dark:text-[#DFB6B2]/40 uppercase tracking-widest mb-6">Today's Challenges</h3>
           
           <div className="flex flex-col gap-5">
             <div className="flex items-center justify-between p-4 bg-white/60 dark:bg-[#190019]/60 rounded-[20px] border border-white/20 dark:border-white/5 shadow-sm hover:scale-[1.02] transition-transform cursor-pointer">
               <div className="w-12 h-12 rounded-[14px] bg-purple-50 dark:bg-[#2B124C] flex items-center justify-center text-2xl border border-white/20 dark:border-white/5">🧩</div>
               <div className="flex-1 ml-4">
                 <h4 className="font-extrabold text-[#362A4A] dark:text-[#FBE4D8] text-[15px]">Logic Puzzle</h4>
                 <p className="text-purple-600 dark:text-[#DFB6B2] text-[13px] font-black tracking-wide">+ 20 XP</p>
               </div>
             </div>

             <div className="flex items-center justify-between p-4 bg-white/60 dark:bg-[#190019]/60 rounded-[20px] border border-white/20 dark:border-white/5 shadow-sm hover:scale-[1.02] transition-transform cursor-pointer">
               <div className="w-12 h-12 rounded-[14px] bg-purple-50 dark:bg-[#2B124C] flex items-center justify-center text-2xl border border-white/20 dark:border-white/5">⏱️</div>
               <div className="flex-1 ml-4">
                 <h4 className="font-extrabold text-[#362A4A] dark:text-[#FBE4D8] text-[15px]">Quick Quiz</h4>
                 <p className="text-purple-600 dark:text-[#DFB6B2] text-[13px] font-black tracking-wide">+ 10 XP</p>
               </div>
             </div>
           </div>
        </ NeumorphicCard>

        {/* Top Students */}
        <NeumorphicCard className="p-8">
           <div className="flex justify-between items-center mb-6">
             <h3 className="text-[14px] font-extrabold text-gray-400 dark:text-[#DFB6B2]/40 uppercase tracking-widest">Top Students</h3>
             <button className="text-gray-400 dark:text-[#DFB6B2]/40 hover:text-[#362A4A] dark:hover:text-[#FBE4D8] transition-colors"><MoreHorizontal className="w-5 h-5"/></button>
           </div>
           
           <div className="flex flex-col gap-4">
             {[
               { name: 'Lily K.', level: 7, xp: 1645, img: 'https://i.pravatar.cc/150?img=5', rank: '🥇' },
               { name: 'Umar M.', level: 6, xp: 1350, img: 'https://i.pravatar.cc/150?img=8', rank: '🥈' },
               { name: 'Priya S.', level: 6, xp: 1235, img: 'https://i.pravatar.cc/150?img=9', rank: '🥉' },
             ].map((student, i) => (
               <div key={i} className={`flex items-center gap-4 p-4 rounded-[20px] ${i === 0 ? 'bg-purple-50 dark:bg-[#190019]/80 shadow-md border border-white/20 dark:border-white/5' : 'bg-transparent border border-transparent'} transition-all cursor-pointer`}>
                  <span className="text-[20px] w-6 text-center">{student.rank}</span>
                  <img src={student.img} className="w-[42px] h-[42px] rounded-full object-cover border-2 border-white dark:border-[#2B124C] shadow-sm" alt={student.name} />
                  <div className="flex-1">
                    <h4 className="font-extrabold text-[#362A4A] dark:text-[#FBE4D8] text-[15px]">{student.name}</h4>
                    <p className="text-gray-400 dark:text-[#DFB6B2]/50 text-[12px] font-bold tracking-wide">Level {student.level}</p>
                  </div>
                  <div className="text-right">
                     <span className="font-black text-[#362A4A] dark:text-[#FBE4D8] text-[15px] block">{student.xp}</span>
                     <span className="text-[11px] text-gray-400 dark:text-[#DFB6B2]/40 font-extrabold tracking-widest uppercase">XP</span>
                  </div>
               </div>
             ))}
           </div>
        </NeumorphicCard>

        {/* Invite Friends Card */}
        <NeumorphicCard className="p-8 bg-gradient-to-br from-purple-100/40 dark:from-[#190019]/40 to-purple-200/40 dark:to-[#522B5B]/40 flex-1 flex flex-col justify-center items-center text-center relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#854F6C_1px,_transparent_1.5px)]" style={{backgroundSize: '16px 16px'}}></div>
           <div className="w-16 h-16 rounded-full bg-white dark:bg-[#190019] shadow-lg flex items-center justify-center mb-5 relative z-10 border border-white/20 dark:border-white/5">
             <Gift className="w-8 h-8 text-purple-600 dark:text-[#854F6C]" />
           </div>
           <h3 className="text-[18px] font-black text-[#362A4A] dark:text-[#FBE4D8] mb-2 relative z-10">Invite Friends</h3>
           <p className="text-gray-500 dark:text-[#DFB6B2]/60 font-semibold text-[14px] leading-relaxed mb-6 px-4 relative z-10">
             Earn <span className="text-purple-600 dark:text-[#FBE4D8] font-black">+50 XP</span> for every friend who joins!
           </p>
           <div className="flex w-full items-center bg-white/60 dark:bg-black/40 backdrop-blur-md rounded-full p-1.5 border border-white/40 dark:border-white/5 shadow-sm relative z-10 font-bold">
             <div className="pl-4 pr-2 py-2 truncate flex-1 text-left text-[13px] text-gray-400 dark:text-[#DFB6B2]/50 select-all">
               nexus.edu/i/emma
             </div>
             <button className="bg-purple-500 dark:bg-[#522B5B] text-white dark:text-[#FBE4D8] p-2.5 rounded-full shadow-md">
               <LinkIcon className="w-4 h-4" />
             </button>
           </div>
        </NeumorphicCard>
      </div>
    </div>
  );
}
