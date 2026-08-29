import React from 'react';
import { ABOUT_DATA } from '../data/portfolioData';
import { Brain, BarChart3, Sparkles, CheckCircle2, Terminal, Code2, ShieldCheck, Compass } from 'lucide-react';

export const About: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="w-6 h-6 text-indigo-400" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6 text-cyan-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-purple-400" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-blue-400" />;
      default:
        return <Terminal className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="about" className="py-20 relative bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Profile Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-slate-400 text-base">
            Discover my background, passion for artificial intelligence, and core engineering philosophy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Bio Text Box */}
          <div className="lg:col-span-5 space-y-6 bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800/80 backdrop-blur-md shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="p-2.5 rounded-xl bg-indigo-950 border border-indigo-500/30 text-cyan-400">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Aspiring ML Engineer</h3>
                <p className="text-xs text-indigo-300 font-mono">Current Student in Pakistan</p>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              I am an <strong className="text-white">AI student passionate about Machine Learning, Data Science, Python</strong>, and solving real-world problems. My journey centers around transforming raw complex data into clean actionable insights and high-performing machine learning models.
            </p>

            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              I enjoy <strong className="text-cyan-300">continuous learning</strong>, building practical AI projects, and exploring modern algorithms from Spam Classification to Computer Vision. I believe hands-on project experience is the true key to mastering artificial intelligence.
            </p>

            {/* Quick Core Strengths Checklist */}
            <div className="pt-2 space-y-2 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Hands-on experience with Scikit-learn, Pandas & NumPy</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Data Preprocessing & Exploratory Data Analysis (EDA)</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Clean Python & C++ coding standards</span>
              </div>
            </div>

          </div>

          {/* Highlights Grid Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_DATA.highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/80 hover:border-indigo-500/40 transition-all duration-300 group shadow-md"
              >
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 w-fit mb-4 group-hover:scale-110 group-hover:border-indigo-500/40 transition-all">
                  {getIcon(item.icon)}
                </div>
                <h4 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
