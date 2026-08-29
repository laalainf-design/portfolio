import React from 'react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';
import { Award, Code2, GitPullRequest, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';

export const Achievements: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-6 h-6 text-amber-400" />;
      case 'Code2':
        return <Code2 className="w-6 h-6 text-cyan-400" />;
      case 'GitPullRequest':
        return <GitPullRequest className="w-6 h-6 text-purple-400" />;
      default:
        return <Trophy className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="achievements" className="py-20 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-cyan-400" />
            <span>Milestones & Growth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-slate-400 text-base">
            Recognitions, project milestones, and commitment to continuous machine learning mastery.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS_DATA.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-3xl bg-slate-900/50 hover:bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 transition-all duration-300 shadow-lg flex flex-col justify-between group"
            >
              <div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 group-hover:border-indigo-500/40 w-fit mb-5 transition-all">
                  {getIcon(item.iconName)}
                </div>

                <span className="text-[11px] font-mono text-cyan-300 bg-indigo-950/80 px-2.5 py-1 rounded-md border border-indigo-500/30">
                  {item.category}
                </span>

                <h3 className="text-lg font-bold text-white mt-3 mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-indigo-300">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Verified Milestone
                </span>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
