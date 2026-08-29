import React from 'react';
import { HERO_DATA } from '../data/portfolioData';
import { Cpu, ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 relative overflow-hidden text-slate-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-[1px]">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center text-cyan-400">
                <Cpu className="w-4 h-4" />
              </div>
            </div>
            <div>
              <span className="text-base font-bold text-white tracking-tight">Laalain Fatima</span>
              <p className="text-xs text-indigo-300 font-mono">AI & Machine Learning Engineer</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              id="footer-github"
              href={HERO_DATA.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              id="footer-linkedin"
              href={HERO_DATA.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4 text-blue-400" />
            </a>
            <a
              id="footer-email"
              href={`mailto:${HERO_DATA.email}`}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
            </a>
          </div>

          {/* Back to Top */}
          <button
            id="footer-back-to-top"
            onClick={scrollToTop}
            className="p-3 rounded-2xl bg-slate-900 hover:bg-indigo-950/80 border border-slate-800 hover:border-indigo-500/40 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center gap-2"
          >
            <span className="text-xs font-mono font-bold">Back to Top</span>
            <ArrowUp className="w-4 h-4 text-cyan-400" />
          </button>

        </div>

        {/* Footer Credit line */}
        <div className="pt-8 text-center space-y-2">
          <p className="text-slate-300 font-medium flex items-center justify-center gap-1.5">
            <span>Designed & Developed by</span>
            <span className="text-white font-bold bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              Laalain Fatima
            </span>
          </p>
          <p className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} Laalain Fatima. All rights reserved. Pakistan
          </p>
        </div>

      </div>
    </footer>
  );
};
