import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { ResumeModal } from './components/ResumeModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { Project } from './types';
import { Sparkles, Bot } from 'lucide-react';

export default function App() {
  const [selectedDemoProject, setSelectedDemoProject] = useState<Project | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white antialiased overflow-x-hidden">
      
      {/* Navbar */}
      <Navbar
        onOpenResume={() => setIsResumeModalOpen(true)}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
      />

      {/* Main Page Sections */}
      <main>
        <Hero
          onOpenResume={() => setIsResumeModalOpen(true)}
          onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
        />
        <About />
        <Skills />
        <Projects onSelectProjectDemo={(project) => setSelectedDemoProject(project)} />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Bottom-Right AI Assistant Trigger Widget */}
      <button
        id="floating-ai-assistant-btn"
        onClick={() => setIsAIAssistantOpen(true)}
        className="fixed bottom-6 right-6 z-30 p-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:via-purple-500 hover:to-cyan-400 text-white shadow-xl shadow-indigo-600/40 hover:shadow-indigo-600/60 hover:scale-110 transition-all cursor-pointer flex items-center gap-2.5 group"
        title="Ask Laalain's AI Assistant"
      >
        <div className="relative">
          <Bot className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping"></span>
        </div>
        <span className="hidden sm:inline font-bold text-xs pr-1 font-mono tracking-wide">
          Ask AI Assistant
        </span>
      </button>

      {/* Modals */}
      <ProjectDemoModal
        project={selectedDemoProject}
        onClose={() => setSelectedDemoProject(null)}
      />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      <AIAssistantModal
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
      />

    </div>
  );
}
