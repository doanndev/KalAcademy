
import React from 'react';
import { PageType } from '../types';
import { FEATURED_COURSES } from '../constants';

interface LandingPageProps {
  onNavigate: (page: PageType) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate(PageType.LANDING)}>
            <div className="bg-primary p-1 rounded text-white">
              <span className="material-symbols-outlined text-2xl">terminal</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Kal Academy</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#courses" className="hover:text-primary transition-colors">Courses</a>
            <a href="#roadmaps" className="hover:text-primary transition-colors">Roadmaps</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
            <a href="#blog" className="hover:text-primary transition-colors">Blog</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate(PageType.LOGIN)}
              className="text-sm font-semibold hover:text-primary transition-colors"
            >
              Login
            </button>
            <button 
              onClick={() => onNavigate(PageType.LOGIN)}
              className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 transition-all"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[100px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              New Cohort Starting Soon
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Master Coding.<br />Build Real Skills.<br />
              <span className="text-primary">Become an Engineer.</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
              Learn from industry experts with our project-based curriculum designed to take you from hello world to production-ready code.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button 
                onClick={() => onNavigate(PageType.LOGIN)}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-xl shadow-primary/30 transition-all flex items-center gap-2"
              >
                Get Started <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button className="bg-slate-800 hover:bg-slate-700 px-8 py-4 rounded-xl text-lg font-bold transition-all">
                View Courses
              </button>
            </div>
          </div>

          <div className="w-full">
            <div className="bg-[#0d1117] rounded-xl border border-slate-700 shadow-2xl overflow-hidden font-mono text-sm">
              <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-slate-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <span className="text-xs text-slate-500">kal-academy — bash</span>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex gap-3">
                  <span className="text-green-400">$</span>
                  <span className="text-slate-300">npm install career-success</span>
                </div>
                <div className="text-primary">Fetching packages...</div>
                <div className="flex gap-3">
                  <span className="text-green-400">$</span>
                  <span className="text-slate-300">python build_future.py --skills mastery</span>
                </div>
                <div className="text-yellow-400">Optimizing potential... [####################] 100%</div>
                <div className="text-slate-500 space-y-1">
                  <div><span className="text-purple-400">class</span> <span className="text-blue-400">Developer</span> {'{'}</div>
                  <div className="pl-4"><span className="text-purple-400">constructor</span>() {'{'}</div>
                  <div className="pl-8"><span className="text-blue-400">this</span>.status = <span className="text-green-400">'hired'</span>;</div>
                  <div className="pl-8"><span className="text-blue-400">this</span>.skills = [<span className="text-green-400">'React'</span>, <span className="text-green-400">'Node'</span>, <span className="text-green-400">'AI'</span>];</div>
                  <div className="pl-4">{'}'}</div>
                  <div>{'}'}</div>
                </div>
                <div className="w-2 h-5 bg-primary animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section id="courses" className="py-32 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-black mb-4">Featured Courses</h2>
              <p className="text-slate-400">Accelerated paths to industry-standard proficiency.</p>
            </div>
            <a href="#" className="text-primary font-bold flex items-center gap-1 hover:underline">
              All Courses <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_COURSES.map((course) => (
              <div 
                key={course.id}
                className="group bg-surface border border-slate-800 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 cursor-pointer"
                onClick={() => onNavigate(PageType.LOGIN)}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest text-white">
                    {course.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest
                      ${course.level === 'Beginner' ? 'bg-green-500/10 text-green-500' : 
                        course.level === 'Intermediate' ? 'bg-blue-500/10 text-blue-500' : 'bg-purple-500/10 text-purple-500'}`}>
                      {course.level}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2">{course.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                    <span className="text-lg font-black text-primary">${course.price}</span>
                    <button className="text-sm font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Enroll Now <span className="material-symbols-outlined text-sm">chevron_right</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmaps */}
      <section id="roadmaps" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Career Roadmaps</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Don't know where to start? Follow our curated paths from zero to hireable.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {['Frontend Mastery', 'AI Engineer'].map((title, i) => (
              <div key={title} className="bg-surface border border-slate-800 p-8 rounded-2xl">
                <div className="flex items-center gap-4 mb-10">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center 
                    ${i === 0 ? 'bg-primary/20 text-primary' : 'bg-purple-500/20 text-purple-500'}`}>
                    <span className="material-symbols-outlined">{i === 0 ? 'web' : 'smart_toy'}</span>
                  </div>
                  <h3 className="text-2xl font-bold">{title}</h3>
                </div>
                <div className="space-y-8 relative pl-8 border-l-2 border-slate-800">
                   {[
                     { phase: 'Foundations', sub: i === 0 ? 'HTML, CSS, JS' : 'Python, Math, Data' },
                     { phase: 'Frameworks', sub: i === 0 ? 'React, Tailwind, Redux' : 'PyTorch, Transformers' },
                     { phase: 'Production', sub: i === 0 ? 'Testing, CI/CD, Perf' : 'MLOps, Deployment' }
                   ].map((item, idx) => (
                     <div key={idx} className="relative">
                       <div className={`absolute -left-[41px] top-1 w-4 h-4 rounded-full border-4 border-background-dark 
                         ${idx < 2 ? (i === 0 ? 'bg-primary' : 'bg-purple-500') : 'bg-slate-700'}`}></div>
                       <p className={`font-bold text-lg ${idx === 2 ? 'opacity-50' : ''}`}>Phase {idx + 1}: {item.phase}</p>
                       <p className={`text-sm text-slate-500 ${idx === 2 ? 'opacity-50' : ''}`}>{item.sub}</p>
                     </div>
                   ))}
                </div>
                <button className="mt-10 w-full py-4 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold transition-all">
                  View Roadmap Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400">Invest in your career with a plan that fits your goals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Free', price: '0', desc: 'Kickstart your journey.', items: ['5 starter courses', 'Community Discord', 'Basic templates'] },
              { name: 'Pro', price: '29', desc: 'Complete toolkit for engineers.', items: ['50+ Premium Courses', 'Private Mentorship', 'Expert Code Reviews', 'Job Placement'], popular: true },
              { name: 'Enterprise', price: 'Custom', desc: 'For teams and corps.', items: ['License Management', 'Success Manager', 'Custom Paths', 'Analytics Dashboard'] }
            ].map((plan) => (
              <div key={plan.name} className={`relative p-8 rounded-2xl border flex flex-col transition-all duration-300
                ${plan.popular ? 'bg-surface border-primary ring-4 ring-primary/10' : 'bg-surface border-slate-800 hover:border-slate-700'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className={`text-4xl font-black ${plan.popular ? 'text-primary' : ''}`}>${plan.price}</span>
                    {plan.price !== 'Custom' && <span className="text-slate-500 text-sm">/mo</span>}
                  </div>
                  <p className="text-slate-500 text-sm">{plan.desc}</p>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <span className={`material-symbols-outlined text-lg ${plan.popular ? 'text-primary' : 'text-green-500'}`}>check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-xl font-bold transition-all
                  ${plan.popular ? 'bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20' : 'border border-slate-700 hover:bg-slate-800'}`}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1 rounded text-white">
                <span className="material-symbols-outlined text-xl">terminal</span>
              </div>
              <span className="text-lg font-bold tracking-tight">Kal Academy</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs mb-6">
              Empowering the next generation of engineers with world-class education and real-world projects.
            </p>
            <div className="flex gap-4">
              {['alternate_email', 'public', 'groups'].map(icon => (
                <a key={icon} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">{icon}</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Courses</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Roadmaps</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2024 Kal Academy. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Systems Operational
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
