import React from 'react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { GraduationCap, MapPin, CheckCircle2, BookOpen, Award } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 relative bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">Degree</span>
          </h2>
          <p className="text-slate-400 text-base">
            Formal academic foundation in artificial intelligence, computer science, and data engineering.
          </p>
        </div>

        {/* Education Card */}
        <div className="max-w-3xl mx-auto">
          {EDUCATION_DATA.map((edu, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-all duration-300 shadow-xl relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 rounded-2xl bg-indigo-950 border border-indigo-500/30 text-cyan-400">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                    <p className="text-sm font-medium text-indigo-300 mt-0.5">{edu.field}</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-950 border border-cyan-500/30 text-xs font-mono text-cyan-300 font-bold self-start sm:self-center">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span>{edu.status}</span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 my-6">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{edu.institution} — {edu.location}</span>
              </div>

              {/* Academic Highlights */}
              <div className="space-y-3 bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80">
                <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block">
                  Curriculum & Academic Focus:
                </span>
                {edu.highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
