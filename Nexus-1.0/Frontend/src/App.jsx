import React from 'react';
import { 
  Home, Trophy, Target, GraduationCap, MessageSquare, 
  Settings, LogOut, Search, Bell, ChevronRight, 
  CheckCircle2, Zap, LayoutDashboard, MoreHorizontal, UserPlus, Gift, Link
} from 'lucide-react';
import heronight from './assets/heronight.png';

const NeumorphicCard = ({ children, className = "" }) => (
  <div className={`bg-[#2B124C]/40 backdrop-blur-xl rounded-[32px] border border-white/10 shadow-[8px_8px_16px_rgba(25,0,25,0.4),-4px_-4px_12px_rgba(82,43,91,0.2)] ${className}`}>
    {children}
  </div>
);

const Sidebar = () => (
  <div className="w-[240px] fixed left-0 top-0 h-screen flex flex-col items-center py-6 bg-transparent z-50">
    <div className="bg-[#190019] rounded-[32px] w-[200px] h-[calc(100vh-48px)] flex flex-col py-8 justify-between shadow-2xl shadow-black/60 border border-white/5">
      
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
        <div className="w-full flex items-center gap-4 text-[#FBE4D8] cursor-pointer relative py-3">
          <div className="bg-[#522B5B]/30 absolute inset-0 rounded-[12px] -mx-4 px-4 translate-x-2 w-[calc(100%+8px)]"></div>
          <div className="absolute left-[-24px] w-1.5 h-6 bg-[#DFB6B2] rounded-r-full"></div>
          <Home className="w-[20px] h-[20px] z-10" />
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
          < GraduationCap className="w-[20px] h-[20px] group-hover:scale-110 transition-transform" />
          <span className="font-semibold text-[15px]">Courses</span>
        </div>
        
        <div className="w-full flex items-center gap-4 text-[#DFB6B2]/50 hover:text-[#FBE4D8] transition-colors cursor-pointer py-3 group">
          <MessageSquare className="w-[20px] h-[20px] group-hover:scale-110 transition-transform" />
          <span className="font-semibold text-[15px]">Messages</span>
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className="flex flex-col gap-4 w-full px-6 border-t border-white/5 pt-6">
        <div className="w-full flex items-center gap-4 text-[#DFB6B2]/50 hover:text-[#FBE4D8] transition-colors cursor-pointer py-2">
          <Settings className="w-[20px] h-[20px]" />
          <span className="font-semibold text-[15px]">Settings</span>
        </div>
        <div className="w-full flex items-center gap-4 text-[#DFB6B2]/70 hover:text-[#DFB6B2] transition-colors cursor-pointer py-2">
          <LogOut className="w-[20px] h-[20px]" />
          <span className="font-semibold text-[15px]">Log Out</span>
        </div>
      </div>
    </div>
  </div>
);

const Topbar = () => (
  <div className="flex justify-between items-center px-6 py-6 sticky top-0 bg-transparent z-40 hidden lg:flex">
    <div className="flex items-center gap-8 text-[#FBE4D8] font-medium text-[15px]">
      <span className="cursor-pointer text-[#DFB6B2]/60 hover:text-[#FBE4D8] transition-colors font-semibold">Challenges</span>
      <span className="cursor-pointer text-[#DFB6B2]/60 hover:text-[#FBE4D8] transition-colors font-semibold">Progress</span>
      <span className="cursor-pointer text-[#DFB6B2]/60 hover:text-[#FBE4D8] transition-colors font-semibold">Courses</span>
      <span className="cursor-pointer text-[#DFB6B2]/60 hover:text-[#FBE4D8] transition-colors font-semibold">Community</span>
    </div>

    <div className="flex items-center gap-6">
      <label className="flex items-center bg-[#2B124C]/40 backdrop-blur-md rounded-full px-5 py-2.5 border border-white/10 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.2)] focus-within:ring-2 ring-[#522B5B] w-[260px] transition-all">
        <Search className="w-5 h-5 text-[#DFB6B2]/50 mr-3" />
        <input type="text" placeholder="Search" className="bg-transparent focus:outline-none placeholder:text-[#DFB6B2]/30 text-[#FBE4D8] w-full text-[15px] font-medium" />
      </label>
      
      <div className="relative cursor-pointer">
        <div className="bg-[#2B124C]/40 backdrop-blur-md p-3 rounded-full border border-white/10 shadow-[4px_4px_8px_rgba(0,0,0,0.3)] hover:shadow-[2px_2px_4px_rgba(0,0,0,0.3)] transition-all">
          <Bell className="w-5 h-5 text-[#FBE4D8]" />
        </div>
        <span className="absolute top-0 right-0 w-[12px] h-[12px] bg-[#854F6C] rounded-full border-[2px] border-[#190019] translate-x-[2px] translate-y-[2px]"></span>
      </div>
      
      <div className="flex items-center gap-4 cursor-pointer hover:bg-white/5 p-2 pr-4 rounded-full transition-colors border border-transparent hover:border-white/10 shadow-sm">
        <img src="https://i.pravatar.cc/150?img=1" alt="Emma Roberts" className="w-[42px] h-[42px] rounded-full object-cover border-[2.5px] border-[#2B124C] shadow-md" />
        <div className="flex flex-col text-[#FBE4D8]">
          <span className="font-extrabold text-[14px] leading-tight flex items-center gap-1">Emma Roberts</span>
          <span className="text-[12px] text-[#DFB6B2]/60 font-semibold tracking-wide">emmarg@email.com</span>
        </div>
      </div>
    </div>
  </div>
);

const App = () => {
  return (
    <div className="min-h-screen w-full bg-[#190019] bg-gradient-to-br from-[#190019] via-[#2B124C] to-[#522B5B] font-sans text-[#FBE4D8] overflow-x-hidden relative selection:bg-[#854F6C]/50">
      
      {/* Decorative Orbs for Nocturnal Twilight */}
      <div className="absolute top-[-5%] left-[5%] w-[40vw] h-[40vw] bg-[#522B5B]/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-[#854F6C]/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] bg-[#2B124C]/30 rounded-full blur-[80px] pointer-events-none z-0"></div>

      <Sidebar />
      
      <div className="ml-[240px] px-10 pb-12 pr-12 min-h-screen relative z-10 flex flex-col max-w-[1600px] mx-auto">
        <Topbar />
        
        {/* Main Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6 relative z-10 w-full">
          
          {/* Left Column (8 cols) */}
          <div className="col-span-1 lg:col-span-8 flex flex-col gap-10">
            
            {/* Hero Section */}
            <NeumorphicCard className="flex justify-between items-center p-10 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5 pointer-events-none"></div>
              <div className="absolute -right-20 -top-20 w-[400px] h-[400px] bg-gradient-to-b from-[#522B5B] to-transparent rounded-full blur-3xl opacity-30"></div>
              
              <div className="flex flex-col gap-4 relative z-10 py-2">
                <h1 className="text-[46px] font-black text-[#FBE4D8] tracking-tight leading-none mb-1">
                  Welcome, Emma!
                </h1>
                <p className="text-[17px] text-[#DFB6B2]/80 font-semibold max-w-[420px] leading-relaxed mb-4">
                  Ready to boost your learning today? <br/>
                  You're off to a great start! Keep it up and reach your goals.
                </p>
                <button className="bg-gradient-to-r from-[#522B5B] to-[#854F6C] text-[#FBE4D8] font-extrabold text-[15px] px-8 py-3.5 rounded-full w-fit shadow-[4px_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[inset_2px_2px_5px_rgba(255,255,255,0.1)] hover:scale-[0.98] transition-all border border-white/10 inline-flex items-center gap-2">
                  Start Test <ChevronRight className="w-5 h-5 text-[#FBE4D8]" />
                </button>
              </div>

              {/* High Quality Hero Artwork */}
              <div className="relative z-10 w-[320px] h-[320px] -mt-10 mr-[-20px] hidden md:block group-hover:scale-[1.02] transition-transform duration-700">
                 <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-8 bg-black/60 blur-2xl rounded-[100%] opacity-60"></div>
                 <img 
                    src={heronight} 
                    alt="Student Studying Illustration" 
                    className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-20"
                 />
                 <div className="absolute left-10 top-10 text-3xl transform -rotate-12 drop-shadow-md animate-pulse z-30">✨</div>
              </div>
            </NeumorphicCard>

            {/* Row 1: Goals & Streak */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Your Goal Card */}
              <NeumorphicCard className="p-8 flex flex-col justify-between min-h-[240px]">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-[14px] font-extrabold text-[#DFB6B2]/40 uppercase tracking-widest mb-3">Your Goal</h3>
                    <h2 className="text-[28px] font-black text-[#FBE4D8] leading-tight">Top 5%<br/>of Students</h2>
                  </div>
                  <div className="w-14 h-14 rounded-[18px] bg-[#2B124C]/60 border border-white/5 shadow-[4px_4px_10px_rgba(0,0,0,0.3)] flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-[#DFB6B2]" />
                  </div>
                </div>
                
                <div className="mt-8">
                  <div className="flex justify-between text-[#FBE4D8] text-[15px] font-extrabold mb-3">
                    <span className="text-[#DFB6B2]/50">Progress</span>
                    <span>72%</span>
                  </div>
                  <div className="w-full bg-black/40 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.3)] rounded-full h-[12px] p-[2px]">
                    <div className="bg-gradient-to-r from-[#522B5B] to-[#854F6C] h-full rounded-full w-[72%] shadow-[0px_2px_4px_rgba(0,0,0,0.5)] relative flex items-center justify-end">
                      <div className="w-[18px] h-[18px] bg-[#FBE4D8] rounded-full shadow-md mr-[-4px]"></div>
                    </div>
                  </div>
                </div>
              </NeumorphicCard>

              {/* Streak Card */}
              <NeumorphicCard className="p-8 flex flex-col justify-between min-h-[240px]">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-[14px] font-extrabold text-[#DFB6B2]/40 uppercase tracking-widest mb-3">Streak</h3>
                    <div className="flex items-center gap-3">
                      <span className="px-4 py-1.5 bg-[#854F6C]/20 text-[#DFB6B2] rounded-full font-extrabold text-[15px] border border-[#854F6C]/30 shadow-sm">+ 30 XP</span>
                    </div>
                    <p className="text-[#DFB6B2]/60 font-bold text-[16px] mt-3">You've got this!</p>
                  </div>
                  <div className="w-14 h-14 rounded-[18px] bg-[#2B124C]/60 border border-white/5 shadow-[4px_4px_10px_rgba(0,0,0,0.3)] flex items-center justify-center">
                    <Zap className="w-6 h-6 text-[#DFB6B2]" />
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
                            ? (isToday ? 'bg-gradient-to-br from-[#522B5B] to-[#854F6C] text-[#FBE4D8] shadow-[2px_4px_8px_rgba(0,0,0,0.4)] transform scale-110 border-2 border-[#190019]' 
                                       : 'bg-[#190019] text-[#DFB6B2] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.3)] border border-white/5')
                            : 'bg-transparent text-[#DFB6B2]/60 font-semibold'}`
                        }>
                          {isMtoF && !isToday && <CheckCircle2 className="w-5 h-5 text-[#522B5B]" />}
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
                <div className="absolute -right-10 -top-10 w-48 h-48 bg-[#522B5B]/30 rounded-full blur-2xl"></div>
                <h3 className="text-[14px] font-extrabold text-[#DFB6B2]/40 uppercase tracking-widest mb-6">Continue Studying</h3>
                
                <div className="bg-[#190019]/60 backdrop-blur-sm rounded-[24px] p-6 border border-white/5 shadow-[4px_4px_12px_rgba(0,0,0,0.3)] flex-1 flex flex-col justify-between">
                  <div className="flex gap-4 items-start mb-6">
                    <div className="w-14 h-14 bg-[#2B124C] rounded-2xl flex items-center justify-center text-[26px] shadow-sm border border-white/5">
                      🧮
                    </div>
                    <div className="pt-1">
                      <h4 className="text-[18px] font-black text-[#FBE4D8] leading-tight mb-1">Discrete<br/>Mathematics</h4>
                      <p className="text-[#DFB6B2]/50 font-bold text-[13px] mt-2 tracking-wide uppercase">Earning 7 for Set Theory</p>
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-[#522B5B] to-[#854F6C] text-[#FBE4D8] font-extrabold text-[15px] py-4 rounded-xl shadow-lg hover:shadow-purple-900/40 hover:scale-[0.98] transition-all flex justify-center items-center gap-2">
                    Resume <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </NeumorphicCard>

              {/* Review & Reinforce */}
              <NeumorphicCard className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-[14px] font-extrabold text-[#DFB6B2]/40 uppercase tracking-widest">Review & Reinforce</h3>
                  <button className="text-[#DFB6B2]/40 hover:text-[#FBE4D8] font-extrabold text-[13px] uppercase tracking-wider transition-colors">View All</button>
                </div>
                
                <div className="flex flex-col gap-3">
                  
                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/5 shadow-sm group">
                    <div className="mt-1">
                       <CheckCircle2 className="w-6 h-6 text-[#DFB6B2]/20 group-hover:text-[#522B5B] transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[15px] font-bold text-[#DFB6B2] opacity-40 line-through">Revise Chapter 5</h4>
                      <p className="text-[#DFB6B2]/30 font-semibold text-[13px] mt-0.5">OS Theory 207</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-[#190019]/80 rounded-2xl border border-white/5 shadow-[4px_4px_16px_rgba(0,0,0,0.4)] cursor-pointer transform hover:-translate-y-1 transition-transform relative">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl bg-[#522B5B]"></div>
                    <div className="mt-1 pl-1">
                       <div className="w-6 h-6 rounded-full border-[2.5px] border-[#522B5B] bg-[#190019]"></div>
                    </div>
                    <div className="flex-1 relative">
                      <h4 className="text-[16px] font-extrabold text-[#FBE4D8] mb-1">Practice Set: Math Puzzles</h4>
                      <p className="text-[#DFB6B2]/60 font-semibold text-[13px] mb-4 tracking-wide">Discrete Math 301</p>
                      <button className="bg-[#2B124C] hover:bg-[#522B5B] text-[#FBE4D8] font-extrabold px-5 py-2.5 rounded-[10px] text-[13px] transition-colors shadow-sm border border-white/5">
                        Continue
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/5 shadow-sm group">
                    <div className="mt-1">
                       <CheckCircle2 className="w-6 h-6 text-[#522B5B]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[15px] font-bold text-[#DFB6B2] opacity-40 line-through">Quiz: Chapter 3</h4>
                      <p className="text-[#DFB6B2]/30 font-semibold text-[13px] mt-0.5">Discrete Math 301</p>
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
               <h3 className="text-[14px] font-extrabold text-[#DFB6B2]/40 uppercase tracking-widest mb-6">Today's Challenges</h3>
               
               <div className="flex flex-col gap-5">
                 <div className="flex items-center justify-between p-4 bg-[#190019]/60 rounded-[20px] border border-white/5 shadow-[2px_2px_8px_rgba(0,0,0,0.3)] gap-4 hover:scale-[1.02] transition-transform cursor-pointer">
                   <div className="w-12 h-12 rounded-[14px] bg-[#2B124C] flex items-center justify-center text-2xl shadow-inner border border-white/5">🧩</div>
                   <div className="flex-1">
                     <h4 className="font-extrabold text-[#FBE4D8] text-[15px]">Logic Puzzle</h4>
                     <p className="text-[#DFB6B2] text-[13px] font-black tracking-wide">+ 20 XP</p>
                   </div>
                 </div>

                 <div className="flex items-center justify-between p-4 bg-[#190019]/60 rounded-[20px] border border-white/5 shadow-[2px_2px_8px_rgba(0,0,0,0.3)] gap-4 hover:scale-[1.02] transition-transform cursor-pointer">
                   <div className="w-12 h-12 rounded-[14px] bg-[#2B124C] flex items-center justify-center text-2xl shadow-inner border border-white/5">⏱️</div>
                   <div className="flex-1">
                     <h4 className="font-extrabold text-[#FBE4D8] text-[15px]">Quick Quiz</h4>
                     <p className="text-[#DFB6B2] text-[13px] font-black tracking-wide">+ 10 XP</p>
                   </div>
                 </div>

                 <div className="flex items-center justify-between p-4 bg-transparent rounded-[20px] border border-white/5 gap-4 opacity-50 grayscale pt-2">
                   <div className="w-12 h-12 rounded-[14px] bg-[#2B124C] flex items-center justify-center text-2xl border border-white/5">✅</div>
                   <div className="flex-1">
                     <h4 className="font-bold text-[#FBE4D8] text-[15px] line-through">Task Completed</h4>
                     <p className="text-[#DFB6B2]/50 text-[13px] font-black tracking-wide">+ 10 XP</p>
                   </div>
                 </div>
               </div>
            </ NeumorphicCard>

            {/* Top Students */}
            <NeumorphicCard className="p-8">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-[14px] font-extrabold text-[#DFB6B2]/40 uppercase tracking-widest">Top Students</h3>
                 <button className="text-[#DFB6B2]/40 hover:text-[#FBE4D8] transition-colors"><MoreHorizontal className="w-5 h-5"/></button>
               </div>
               
               <div className="flex flex-col gap-4">
                 {[
                   { name: 'Lily K.', level: 7, xp: 1645, img: 'https://i.pravatar.cc/150?img=5', rank: '🥇' },
                   { name: 'Umar M.', level: 6, xp: 1350, img: 'https://i.pravatar.cc/150?img=8', rank: '🥈' },
                   { name: 'Priya S.', level: 6, xp: 1235, img: 'https://i.pravatar.cc/150?img=9', rank: '🥉' },
                 ].map((student, i) => (
                   <div key={i} className={`flex items-center gap-4 p-4 rounded-[20px] ${i === 0 ? 'bg-[#190019]/80 shadow-[2px_2px_8px_rgba(0,0,0,0.4)] border border-white/5' : 'bg-transparent border border-transparent'} transition-all cursor-pointer`}>
                      <span className="text-[20px] w-6 text-center">{student.rank}</span>
                      <img src={student.img} className="w-[42px] h-[42px] rounded-full object-cover border-2 border-[#2B124C] shadow-sm" alt={student.name} />
                      <div className="flex-1">
                        <h4 className="font-extrabold text-[#FBE4D8] text-[15px]">{student.name}</h4>
                        <p className="text-[#DFB6B2]/50 text-[12px] font-bold tracking-wide">Level {student.level}</p>
                      </div>
                      <div className="text-right">
                         <span className="font-black text-[#FBE4D8] text-[15px] block">{student.xp}</span>
                         <span className="text-[11px] text-[#DFB6B2]/40 font-extrabold tracking-widest uppercase">XP</span>
                      </div>
                   </div>
                 ))}
               </div>
            </NeumorphicCard>

            {/* Invite Friends Card */}
            <NeumorphicCard className="p-8 bg-gradient-to-br from-[#190019]/40 to-[#522B5B]/40 flex-1 flex flex-col justify-center items-center text-center relative overflow-hidden">
               {/* Background pattern */}
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#DFB6B2_1px,_transparent_1.5px)]" style={{backgroundSize: '16px 16px'}}></div>
               
               <div className="w-16 h-16 rounded-full bg-[#190019] shadow-lg flex items-center justify-center mb-5 relative z-10 border border-white/5">
                 <Gift className="w-8 h-8 text-[#854F6C]" />
               </div>
               
               <h3 className="text-[18px] font-black text-[#FBE4D8] mb-2 relative z-10">Invite Friends</h3>
               <p className="text-[#DFB6B2]/60 font-semibold text-[14px] leading-relaxed mb-6 px-4 relative z-10">
                 Earn <span className="text-[#FBE4D8] font-black">+50 XP</span> for every friend who joins the learning!
               </p>
               
               <div className="flex w-full items-center bg-black/40 backdrop-blur-md rounded-full p-1.5 border border-white/5 shadow-sm relative z-10">
                 <div className="pl-4 pr-2 py-2 truncate flex-1 text-left text-[13px] text-[#DFB6B2]/50 font-bold select-all">
                   nexus.edu/i/emma
                 </div>
                 <button className="bg-[#522B5B] text-[#FBE4D8] p-2.5 rounded-full hover:bg-[#854F6C] transition-colors shadow-md">
                   <Link className="w-4 h-4" />
                 </button>
               </div>
            </NeumorphicCard>
            
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default App;
