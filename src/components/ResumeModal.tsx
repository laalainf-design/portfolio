import React from 'react';
import { HERO_DATA, ABOUT_DATA, SKILL_CATEGORIES, PROJECTS_DATA, EXPERIENCE_DATA, EDUCATION_DATA, ACHIEVEMENTS_DATA } from '../data/portfolioData';
import { X, Download, Printer, FileText, CheckCircle2, Mail, MapPin, Github, Linkedin, Award, ExternalLink } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadTxt = () => {
    const resumeContent = `
===================================================================
LAALAIN FATIMA - CURRICULUM VITAE
AI & Machine Learning Student | Aspiring Machine Learning Engineer
===================================================================
Email: ${HERO_DATA.email}
Location: ${HERO_DATA.location}
GitHub: ${HERO_DATA.github}
LinkedIn: ${HERO_DATA.linkedin}

-------------------------------------------------------------------
SUMMARY
-------------------------------------------------------------------
${ABOUT_DATA.bio}

-------------------------------------------------------------------
EDUCATION
-------------------------------------------------------------------
Degree: Bachelor's in Artificial Intelligence (Current Student)
Field: Artificial Intelligence & Computer Science
Institution: Pakistan

-------------------------------------------------------------------
EXPERIENCE
-------------------------------------------------------------------
Role: Machine Learning Intern
Period: 2024 - Present | Location: Remote / Pakistan
Responsibilities:
- Preprocessed and cleaned structured and unstructured datasets, handling missing values, categorical encoding, and feature scaling.
- Trained and tuned machine learning algorithms including Logistic Regression, Decision Trees, Naive Bayes, and Random Forests using Scikit-learn.
- Evaluated model performance using confusion matrices, accuracy, precision, recall, F1-score, and ROC-AUC curves.
- Documented data analysis workflows and presented exploratory data insights using Jupyter Notebooks and Google Colab.

-------------------------------------------------------------------
TECHNICAL SKILLS
-------------------------------------------------------------------
Programming: Python, C++
Machine Learning: Scikit-learn, Pandas, NumPy, Matplotlib, Data Preprocessing, Exploratory Data Analysis (EDA)
Tools: Google Colab, Jupyter Notebook, Git, GitHub, VS Code

-------------------------------------------------------------------
FEATURED PROJECTS
-------------------------------------------------------------------
1. Spam Email Classification (Python, Scikit-learn, NLP, Naive Bayes)
2. MNIST Digit Recognition (Python, Computer Vision, Neural Networks)
3. Titanic Dataset Exploratory Data Analysis (Pandas, Matplotlib, Seaborn)
4. Website Testing & Bug Reporting Project (Quality Assurance, Bug Tracking)

-------------------------------------------------------------------
KEY ACHIEVEMENTS
-------------------------------------------------------------------
- Completed Machine Learning Internship Tasks
- Built multiple practical AI projects
- Active GitHub learner
===================================================================
`;

    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Laalain_Fatima_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="resume-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-indigo-500/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-950 border border-indigo-500/30 text-cyan-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Curriculum Vitae Preview</h3>
              <p className="text-xs text-indigo-300 font-mono">Laalain Fatima — AI & ML Student</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Print Resume"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={handleDownloadTxt}
              className="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-indigo-600/30"
            >
              <Download className="w-4 h-4" />
              <span>Download TXT Resume</span>
            </button>

            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted Printable Resume Canvas */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-slate-950 text-slate-200 font-sans print:p-0 print:bg-white print:text-black">
          
          {/* Header section */}
          <div className="border-b border-slate-800 pb-6 print:border-black">
            <h1 className="text-3xl font-extrabold text-white print:text-black">{HERO_DATA.name}</h1>
            <p className="text-sm font-semibold text-cyan-400 print:text-gray-800 font-mono mt-1">
              {HERO_DATA.role}
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-mono text-slate-400 print:text-gray-700">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> {HERO_DATA.email}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" /> {HERO_DATA.location}
              </span>
              <a href={HERO_DATA.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-cyan-300">
                <Github className="w-3.5 h-3.5 text-cyan-400" /> GitHub
              </a>
              <a href={HERO_DATA.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-cyan-300">
                <Linkedin className="w-3.5 h-3.5 text-blue-400" /> LinkedIn
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 print:text-black">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed print:text-gray-900">
              {ABOUT_DATA.bio}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 print:text-black">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 print:bg-gray-100 print:border-gray-300">
                <span className="font-bold text-white print:text-black block mb-1">Programming Languages</span>
                <p className="text-slate-300 print:text-gray-800">Python, C++</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 print:bg-gray-100 print:border-gray-300">
                <span className="font-bold text-white print:text-black block mb-1">Machine Learning & Data</span>
                <p className="text-slate-300 print:text-gray-800">Scikit-learn, Pandas, NumPy, Matplotlib, Data Preprocessing, EDA</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 print:bg-gray-100 print:border-gray-300">
                <span className="font-bold text-white print:text-black block mb-1">Tools & Platforms</span>
                <p className="text-slate-300 print:text-gray-800">Google Colab, Jupyter Notebook, Git, GitHub, VS Code</p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 print:text-black">
              Work Experience
            </h2>
            {EXPERIENCE_DATA.map((exp) => (
              <div key={exp.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 print:bg-transparent print:border-b">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white print:text-black">{exp.role}</h3>
                    <p className="text-xs text-indigo-300 print:text-gray-700">{exp.type} — {exp.location}</p>
                  </div>
                  <span className="text-xs font-mono text-cyan-300 print:text-gray-700">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-300 print:text-gray-800 space-y-1">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 print:text-black">
              Education
            </h2>
            {EDUCATION_DATA.map((edu, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 print:bg-transparent print:border-b">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white print:text-black">{edu.degree}</h3>
                    <p className="text-xs text-indigo-300 print:text-gray-700">{edu.field}</p>
                  </div>
                  <span className="text-xs font-mono text-cyan-300 print:text-gray-700">{edu.status}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 print:text-black">
              Projects & Machine Learning Artifacts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {PROJECTS_DATA.map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 print:bg-gray-100">
                  <h4 className="font-bold text-white print:text-black mb-1">{p.title}</h4>
                  <p className="text-slate-300 print:text-gray-800 text-[11px] mb-2">{p.shortDescription}</p>
                  <span className="text-[10px] font-mono text-cyan-300">{p.technologies.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="space-y-2 pb-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 print:text-black">
              Key Achievements
            </h2>
            <ul className="list-disc list-inside text-xs text-slate-300 print:text-gray-800 space-y-1">
              {ACHIEVEMENTS_DATA.map((a) => (
                <li key={a.id}>
                  <strong>{a.title}:</strong> {a.description}
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};
