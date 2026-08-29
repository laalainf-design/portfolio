import React, { useState } from 'react';
import { HERO_DATA } from '../data/portfolioData';
import { ArrowDown, FileText, Mail, Github, Linkedin, MapPin, Sparkles, Brain, Code2, Terminal, Play, CheckCircle2, Cpu, Activity } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
  onOpenAIAssistant: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenAIAssistant }) => {
  const [isRunningPipeline, setIsRunningPipeline] = useState(false);
  const [pipelineOutput, setPipelineOutput] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRunPipeline = () => {
    if (isRunningPipeline) return;
    setIsRunningPipeline(true);
    setPipelineOutput('Initializing dataset & feature encoders...');

    setTimeout(() => {
      setPipelineOutput('Fitting RandomForestClassifier (n_estimators=100)...');
    }, 600);

    setTimeout(() => {
      setPipelineOutput('Optimal hyperparameters converged. Calculating metrics...');
    }, 1200);

    setTimeout(() => {
      setPipelineOutput('Pipeline Status: [SUCCESS] Test Accuracy: 98.6% | F1-Score: 0.982');
      setIsRunningPipeline(false);
    }, 1800);
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* High-tech Neural Mesh Grid Background (No Photo) */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#312e81_1px,transparent_1px)] [background-size:32px_32px] opacity-25"></div>

      {/* Radiant glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-mono tracking-wide shadow-sm shadow-indigo-950/50">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 -ml-4"></span>
              <span>AI & Machine Learning Student</span>
              <span className="text-slate-500">|</span>
              <span className="text-cyan-300 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Pakistan
              </span>
            </div>

            {/* Main Greeting */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
                  {HERO_DATA.name}
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-indigo-300 font-mono">
                {HERO_DATA.role}
              </p>
            </div>

            {/* Subtitle / Description */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              AI & Machine Learning Student passionate about building intelligent solutions using <span className="text-cyan-300 font-semibold">Python</span>, <span className="text-indigo-300 font-semibold">Machine Learning</span> and <span className="text-purple-300 font-semibold">Data Science</span>.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                id="hero-view-projects-btn"
                onClick={() => scrollTo('projects')}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-500 hover:via-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                id="hero-download-resume-btn"
                onClick={onOpenResume}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 text-slate-200 border border-indigo-500/30 hover:border-indigo-500/60 shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2 group"
              >
                <FileText className="w-4 h-4 text-indigo-400 group-hover:text-cyan-300 transition-colors" />
                <span>Download Resume</span>
              </button>

              <button
                id="hero-contact-me-btn"
                onClick={() => scrollTo('contact')}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-950/60 hover:bg-indigo-950/60 text-indigo-200 border border-slate-800 hover:border-indigo-500/40 hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social & Quick Links */}
            <div className="pt-4 flex items-center gap-4 text-slate-400">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500">Connect:</span>
              <a
                id="hero-github-link"
                href={HERO_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900/80 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-500/40 text-slate-300 hover:text-white transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                id="hero-linkedin-link"
                href={HERO_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900/80 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-500/40 text-slate-300 hover:text-white transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
              </a>
              <button
                id="hero-ai-assistant-badge-btn"
                onClick={onOpenAIAssistant}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-950/50 border border-indigo-500/30 text-indigo-300 hover:text-white text-xs font-mono hover:border-indigo-500/60 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI Assistant Active</span>
              </button>
            </div>

            {/* Stats Bar */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-800/80">
              {HERO_DATA.stats.map((stat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/60 backdrop-blur-sm">
                  <div className="text-xl font-bold font-mono bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Right ML Code & Intelligence Console (Replacing Photo) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Glowing ring frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-25 blur-lg"></div>
              
              <div className="relative rounded-3xl bg-slate-900/95 border border-indigo-500/30 p-5 shadow-2xl backdrop-blur-xl space-y-4">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                      <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                    </div>
                    <span className="text-xs font-mono text-slate-400 ml-2 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      ml_pipeline.py
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-indigo-950/80 border border-indigo-500/30 text-[11px] font-mono text-indigo-300">
                    <Cpu className="w-3 h-3 text-cyan-400" />
                    <span>Python 3.11</span>
                  </div>
                </div>

                {/* Code Body */}
                <div className="bg-slate-950/90 rounded-2xl p-4 border border-slate-800/80 font-mono text-xs leading-relaxed overflow-x-auto shadow-inner text-slate-300">
                  <div className="text-slate-500 italic mb-2"># Train & Evaluate Model</div>
                  <div><span className="text-purple-400">from</span> <span className="text-cyan-300">sklearn.ensemble</span> <span className="text-purple-400">import</span> <span className="text-amber-300">RandomForest</span></div>
                  <div><span className="text-purple-400">from</span> <span className="text-cyan-300">sklearn.metrics</span> <span className="text-purple-400">import</span> <span className="text-amber-300">accuracy_score</span></div>
                  <div className="my-1.5 text-slate-600">------------------------------------</div>
                  <div><span className="text-slate-400">model</span> = <span className="text-amber-300">RandomForest</span>(n_estimators=<span className="text-cyan-400">100</span>)</div>
                  <div><span className="text-slate-400">model</span>.<span className="text-blue-400">fit</span>(X_train, y_train)</div>
                  <div className="mt-1"><span className="text-slate-400">predictions</span> = <span className="text-slate-400">model</span>.<span className="text-blue-400">predict</span>(X_test)</div>
                  <div><span className="text-slate-400">acc</span> = <span className="text-blue-400">accuracy_score</span>(y_test, predictions)</div>
                </div>

                {/* Live Metric Stats Box */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-indigo-500/20">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span>Model Accuracy</span>
                      <span className="text-emerald-400 font-bold">98.6%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full w-[98.6%]"></div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/70 border border-purple-500/20">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span>Inference Latency</span>
                      <span className="text-cyan-300 font-bold">12 ms</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-purple-400 to-cyan-400 h-full rounded-full w-[85%]"></div>
                    </div>
                  </div>
                </div>

                {/* Pipeline Execution Output / Interactive Runner */}
                <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className={`w-3.5 h-3.5 ${isRunningPipeline ? 'text-amber-400 animate-spin' : 'text-cyan-400'}`} />
                      <span className="text-xs font-mono text-slate-300">Live Model Pipeline</span>
                    </div>
                    <button
                      id="hero-run-pipeline-btn"
                      onClick={handleRunPipeline}
                      disabled={isRunningPipeline}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-indigo-600/30 hover:bg-indigo-600/50 text-cyan-300 border border-indigo-500/40 hover:border-cyan-400 transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50"
                    >
                      <Play className="w-3 h-3 fill-cyan-400" />
                      <span>{isRunningPipeline ? 'Running...' : 'Run Test'}</span>
                    </button>
                  </div>

                  {pipelineOutput ? (
                    <div className="text-[11px] font-mono text-emerald-300 bg-slate-900/80 p-2 rounded-lg border border-emerald-500/30 animate-fade-in flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{pipelineOutput}</span>
                    </div>
                  ) : (
                    <div className="text-[11px] font-mono text-slate-500">
                      Click "Run Test" to trigger dataset verification & inference simulation.
                    </div>
                  )}
                </div>

                {/* Tech Pills Footer */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-indigo-500/20 text-[11px] font-mono text-cyan-300 flex items-center gap-1">
                    <Code2 className="w-3 h-3 text-cyan-400" /> Python & Scikit
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-purple-500/20 text-[11px] font-mono text-purple-300 flex items-center gap-1">
                    <Brain className="w-3 h-3 text-purple-400" /> ML Models
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-blue-500/20 text-[11px] font-mono text-blue-300 flex items-center gap-1">
                    <Terminal className="w-3 h-3 text-blue-400" /> Data Science
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
