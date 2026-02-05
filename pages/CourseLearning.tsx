
import React, { useState } from 'react';
import { PageType } from '../types';
import { COURSE_MODULES } from '../constants';

interface CourseLearningProps {
  onNavigate: (page: PageType) => void;
}

const CourseLearning: React.FC<CourseLearningProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('locking.py');

  return (
    <div className="flex flex-col h-screen bg-background-dark">
      {/* Navbar */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-background-elevated">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate(PageType.DASHBOARD)}>
            <div className="bg-primary size-8 rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-xl">terminal</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight">Kal Academy</h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button className="hover:text-primary transition-colors">Courses</button>
            <button className="hover:text-primary transition-colors">Learning Path</button>
            <button className="hover:text-primary transition-colors">Community</button>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex flex-col items-end">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Course Progress</span>
              <span className="text-xs font-bold text-primary">45%</span>
            </div>
            <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: '45%' }}></div>
            </div>
          </div>
          <div className="flex items-center gap-3 pl-6 border-l border-slate-800">
            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="size-9 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <span className="material-symbols-outlined text-primary text-xl">person</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <nav className="flex items-center gap-2 text-xs font-medium mb-8">
            <button onClick={() => onNavigate(PageType.DASHBOARD)} className="text-slate-500 hover:text-primary transition-colors">Courses</button>
            <span className="material-symbols-outlined text-sm text-slate-600">chevron_right</span>
            <span className="text-slate-200">Advanced Backend Engineering</span>
          </nav>

          <div className="mb-10">
            <h2 className="text-3xl font-black mb-4">Lesson 4: Implementing Distributed Locking with Redis</h2>
            <div className="flex flex-wrap gap-2">
              {['Node.js', 'Docker', 'PostgreSQL', 'Redis'].map(tag => (
                <span key={tag} className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest 
                  ${tag === 'Redis' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-slate-800 text-slate-400'}`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Video Player Mockup */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl group mb-10">
            <div className="absolute inset-0 bg-cover bg-center opacity-60" 
              style={{ backgroundImage: 'url(https://picsum.photos/seed/code/1920/1080)' }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="size-20 rounded-full bg-primary/90 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-2xl group-hover:bg-primary">
                <span className="material-symbols-outlined text-5xl material-symbols-fill">play_arrow</span>
              </button>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
              <div className="h-1.5 w-full bg-white/20 rounded-full mb-4 cursor-pointer">
                <div className="h-full bg-primary w-[37%] rounded-full relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 size-4 bg-white rounded-full border-4 border-primary shadow-lg"></div>
                </div>
              </div>
              <div className="flex items-center justify-between text-white text-xs font-bold uppercase tracking-widest">
                <div className="flex items-center gap-6">
                  <span>08:14 / 22:45</span>
                  <span className="material-symbols-outlined text-lg cursor-pointer">volume_up</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="material-symbols-outlined text-lg cursor-pointer">settings</span>
                  <span className="material-symbols-outlined text-lg cursor-pointer">fullscreen</span>
                </div>
              </div>
            </div>
          </div>

          {/* Code Editor Mockup */}
          <div className="bg-[#1e1e1e] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col mb-10">
            <div className="flex items-center justify-between px-4 h-11 bg-slate-900/50 border-b border-slate-800">
              <div className="flex gap-1 h-full">
                {['locking.py', 'config.env'].map(file => (
                  <button 
                    key={file}
                    onClick={() => setActiveTab(file)}
                    className={`px-4 flex items-center gap-2 text-[11px] font-mono transition-all border-t-2
                      ${activeTab === file ? 'bg-[#1e1e1e] border-primary text-slate-200' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
                  >
                    <span className={`material-symbols-outlined text-sm ${file.endsWith('.py') ? 'text-yellow-500' : 'text-blue-400'}`}>description</span>
                    {file}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-3 py-1 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-[10px] font-black uppercase tracking-widest transition-all">
                  <span className="material-symbols-outlined text-sm">play_arrow</span> Run
                </button>
                <span className="material-symbols-outlined text-slate-500 text-lg cursor-pointer">more_horiz</span>
              </div>
            </div>
            <div className="p-8 font-mono text-sm leading-relaxed overflow-x-auto min-h-[300px]">
              <div className="flex gap-6">
                <div className="text-slate-600 text-right select-none pr-4 border-r border-slate-800/50">
                  {Array.from({length: 12}).map((_, i) => <div key={i}>{i+1}</div>)}
                </div>
                <div className="text-slate-300 whitespace-pre">
                  <div className="text-slate-500 italic"># Import Redis Client</div>
                  <div><span className="text-purple-400">import</span> redis</div>
                  <div><span className="text-purple-400">import</span> time</div>
                  <div className="h-4"></div>
                  <div><span className="text-blue-400">def</span> <span className="text-yellow-200">acquire_lock</span>(client, lock_name, timeout=<span className="text-orange-300">10</span>):</div>
                  <div className="pl-4 text-slate-500 italic">"""Attempt to acquire a distributed lock"""</div>
                  <div className="pl-4">identifier = str(uuid.uuid4())</div>
                  <div className="pl-4"><span className="text-purple-400">if</span> client.<span className="text-yellow-200">setnx</span>(lock_name, identifier):</div>
                  <div className="pl-8">client.<span className="text-yellow-200">expire</span>(lock_name, timeout)</div>
                  <div className="pl-8"><span className="text-purple-400">return</span> identifier</div>
                  <div className="pl-4"><span className="text-purple-400">return</span> <span className="text-primary">False</span></div>
                  <div className="mt-2 inline-block w-2 h-5 bg-primary/50 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between py-10 border-t border-slate-800">
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-800 text-slate-300 font-bold hover:bg-slate-800 transition-all">
              <span className="material-symbols-outlined">arrow_back</span> Previous Lesson
            </button>
            <div className="flex gap-4">
              <button className="px-6 py-3 rounded-xl border border-primary text-primary font-bold hover:bg-primary/10 transition-all">
                Mark Complete
              </button>
              <button className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
                Next Lesson
              </button>
            </div>
          </div>
        </main>

        {/* Lesson Sidebar */}
        <aside className="w-96 flex flex-col border-l border-slate-800 bg-background-elevated overflow-y-auto">
          <div className="p-8 space-y-10">
            <h3 className="text-xl font-bold">Course Content</h3>
            <div className="space-y-8">
              {COURSE_MODULES.map((module) => (
                <div key={module.id} className="space-y-3">
                  <div className={`flex items-center justify-between ${module.isLocked ? 'opacity-50' : ''}`}>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-primary uppercase tracking-widest">Module {module.id.slice(1)}</span>
                      <span className="font-bold text-slate-200">{module.title}</span>
                    </div>
                    <span className="material-symbols-outlined text-slate-500">
                      {module.isLocked ? 'lock' : 'expand_more'}
                    </span>
                  </div>
                  {!module.isLocked && (
                    <div className="space-y-1">
                      {module.lessons.map(lesson => (
                        <div 
                          key={lesson.id}
                          className={`flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer group
                            ${lesson.isActive ? 'bg-primary/10 text-primary border-l-4 border-primary' : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'}`}
                        >
                          <span className={`material-symbols-outlined text-lg ${lesson.completed ? 'text-primary material-symbols-fill' : ''}`}>
                            {lesson.isActive ? 'play_circle' : (lesson.completed ? 'check_circle' : 'circle')}
                          </span>
                          <span className={`text-sm ${lesson.isActive ? 'font-black' : 'font-medium'}`}>{lesson.title}</span>
                          <span className="ml-auto text-[10px] opacity-60 font-mono">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-primary">quiz</span>
                <span className="text-sm font-bold">Lesson Quiz</span>
              </div>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">Complete this lesson and the hands-on exercise to unlock the module certification quiz.</p>
              <button className="w-full py-2 bg-slate-800 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest cursor-not-allowed">
                Locked
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CourseLearning;
