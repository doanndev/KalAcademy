
import React from 'react';
import { PageType } from '../types';

interface DashboardProps {
  onNavigate: (page: PageType) => void;
  user: { name: string; email: string } | null;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, user }) => {
  const sidebarItems = [
    { name: 'Home', icon: 'dashboard', active: true },
    { name: 'Courses', icon: 'school' },
    { name: 'My Projects', icon: 'code_blocks' },
    { name: 'Certificates', icon: 'verified' },
    { name: 'Settings', icon: 'settings' },
  ];

  const labs = [
    { title: 'GraphQL with Node.js', time: 'Starts in 45 mins • Mentor: Sarah K.', date: '24', month: 'Oct', active: true },
    { title: 'System Architecture 101', time: '14:00 PM • Mentor: Marcus Chen', date: '26', month: 'Oct' },
  ];

  return (
    <div className="flex h-screen bg-background-dark overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col border-r border-slate-800 bg-background-elevated shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate(PageType.LANDING)}>
            <div className="bg-primary size-10 rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined">terminal</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-white text-base font-bold leading-none">Kal Academy</h1>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">Coding Excellence</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.name}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
                ${item.active ? 'bg-primary/10 text-primary border border-primary/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="text-sm font-medium">{item.name}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => onNavigate(PageType.LANDING)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 flex flex-col overflow-y-auto bg-background-dark">
        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 border-b border-slate-800 bg-background-dark/50 backdrop-blur-md">
          <div className="flex items-center gap-6 flex-1">
            <h2 className="text-lg font-bold tracking-tight">Student Dashboard</h2>
            <div className="relative w-full max-w-md">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg">search</span>
              <input 
                type="text" 
                placeholder="Search courses, labs, documentation..."
                className="w-full bg-slate-900 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/50 text-slate-200"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:bg-slate-800 rounded-lg transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2.5 size-2 bg-primary rounded-full border-2 border-background-dark"></span>
            </button>
            <div className="h-6 w-px bg-slate-800"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold">{user?.name || 'Alex Rivera'}</p>
                <p className="text-[10px] text-primary uppercase font-black tracking-tighter">Pro Member</p>
              </div>
              <div className="size-10 rounded-full border-2 border-primary/30 p-0.5">
                <img 
                  src="https://picsum.photos/seed/user/100" 
                  className="size-full rounded-full object-cover"
                  alt="Avatar"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full space-y-10">
          {/* Hero Stats */}
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <h1 className="text-3xl font-black tracking-tight mb-2">Welcome back, {user?.name.split(' ')[0] || 'Alex'}!</h1>
              <p className="text-slate-500 text-base max-w-lg">
                You've completed 75% of your <span className="text-primary font-semibold">Full-Stack Web Development</span> track. Just 3 modules to graduation!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <div className="bg-surface border border-slate-800 p-6 rounded-2xl shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Overall Completion</p>
                    <span className="text-emerald-500 text-[10px] font-black bg-emerald-500/10 px-2 py-0.5 rounded-full">+5.2%</span>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="relative size-16">
                      <svg className="size-full -rotate-90">
                        <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="6" className="text-slate-800" />
                        <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="6" strokeDasharray="175.9" strokeDashoffset="44" className="text-primary" />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">75%</span>
                    </div>
                    <div>
                      <p className="text-2xl font-black">24/32</p>
                      <p className="text-xs text-slate-500">Modules Completed</p>
                    </div>
                  </div>
                </div>
                <div className="bg-surface border border-slate-800 p-6 rounded-2xl shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Weekly Goal</p>
                    <span className="text-emerald-500 text-[10px] font-black bg-emerald-500/10 px-2 py-0.5 rounded-full">On Track</span>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="relative size-16">
                      <svg className="size-full -rotate-90">
                        <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="6" className="text-slate-800" />
                        <circle cx="32" cy="32" r="28" fill="transparent" stroke="currentColor" strokeWidth="6" strokeDasharray="175.9" strokeDashoffset="35" className="text-primary" />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-center leading-none">12h<br/>of 15h</span>
                    </div>
                    <div>
                      <p className="text-2xl font-black">12/15</p>
                      <p className="text-xs text-slate-500">Hours this week</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-96">
              <div className="bg-gradient-to-br from-primary to-blue-700 rounded-2xl p-6 text-white relative overflow-hidden shadow-2xl shadow-primary/20">
                <div className="relative z-10">
                  <span className="inline-block px-2 py-0.5 bg-white/20 rounded text-[10px] font-black uppercase tracking-widest mb-4">Current Course</span>
                  <h3 className="text-xl font-bold mb-1">Advanced Backend Engineering</h3>
                  <p className="text-blue-100/80 text-sm mb-6">Lesson 4: Distributed Locking with Redis</p>
                  <div className="mb-8">
                    <div className="flex justify-between text-xs mb-2 font-bold uppercase tracking-widest">
                      <span>Progress</span>
                      <span>45%</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full">
                      <div className="h-full bg-white rounded-full w-[45%]"></div>
                    </div>
                  </div>
                  <button 
                    onClick={() => onNavigate(PageType.LEARNING)}
                    className="w-full py-3 bg-white text-primary font-bold rounded-xl hover:bg-blue-50 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-900/20"
                  >
                    Resume Lesson
                    <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">play_arrow</span>
                  </button>
                </div>
                <div className="absolute -right-8 -bottom-8 size-40 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-1 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Upcoming Live Labs</h2>
                <button className="text-primary text-xs font-bold hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {labs.map((lab) => (
                  <div key={lab.title} className="flex items-center gap-4 p-4 bg-surface border border-slate-800 rounded-2xl hover:border-primary/50 transition-all group cursor-pointer">
                    <div className="flex flex-col items-center justify-center size-14 bg-slate-800/50 rounded-xl group-hover:bg-primary/10 transition-colors">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">{lab.month}</span>
                      <span className="text-xl font-black leading-none">{lab.date}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold">{lab.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{lab.time}</p>
                    </div>
                    {lab.active && (
                      <div className="relative">
                        <span className="flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Achievements & Certificates</h2>
                <button className="text-primary text-xs font-bold hover:underline">Download All</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: 'Frontend Basics', icon: 'verified_user', date: 'Sep 12, 2023' },
                  { name: 'SQL Fundamentals', icon: 'database', date: 'Aug 28, 2023' },
                  { name: 'Advanced Backend', icon: 'lock', locked: true, progress: 15 }
                ].map((cert) => (
                  <div key={cert.name} className={`bg-surface border border-slate-800 p-5 rounded-2xl relative transition-all duration-300
                    ${cert.locked ? 'opacity-60 border-dashed' : 'hover:shadow-xl hover:-translate-y-1 group'}`}>
                    <div className={`size-12 rounded-xl flex items-center justify-center mb-4 
                      ${cert.locked ? 'bg-slate-800 text-slate-500' : 'bg-primary/10 text-primary'}`}>
                      <span className="material-symbols-outlined text-3xl">{cert.icon}</span>
                    </div>
                    <h4 className="text-sm font-bold mb-1">{cert.name}</h4>
                    {cert.locked ? (
                      <div>
                        <p className="text-[10px] text-slate-500 mb-3">Unlock after 100% completion</p>
                        <div className="h-1 bg-slate-800 rounded-full">
                          <div className="h-full bg-slate-500 rounded-full" style={{ width: `${cert.progress}%` }}></div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-[10px] text-slate-500 mb-4">Issued: {cert.date}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">Verified</span>
                          <button className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors text-lg">download</button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
