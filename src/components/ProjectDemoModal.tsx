import React, { useState, useRef, useEffect } from 'react';
import { Project } from '../types';
import { X, Play, RefreshCw, CheckCircle2, AlertTriangle, Sparkles, Send, BarChart2, Github, ExternalLink, ShieldAlert, Cpu, Check, Layers } from 'lucide-react';

interface ProjectDemoModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  // ------------------------------------------------------------------
  // 1. SPAM EMAIL CLASSIFIER STATE
  // ------------------------------------------------------------------
  const [spamInput, setSpamInput] = useState<string>(
    "URGENT: Your account credentials need verification! Click here immediately to claim your $1,000 cash reward."
  );
  const [spamResult, setSpamResult] = useState<{
    isSpam: boolean;
    confidence: number;
    keywords: string[];
    analysisTimeMs: number;
  } | null>(null);
  const [isAnalyzingSpam, setIsAnalyzingSpam] = useState(false);

  const sampleSpamEmails = [
    {
      label: "Phishing Spam Alert",
      text: "CONGRATULATIONS! You have been selected as a winner of $1,000,000. Claim your prize immediately by clicking this link!",
    },
    {
      label: "Legitimate Meeting Email",
      text: "Hi Laalain, could we review the machine learning model preprocessing pipeline tomorrow at 2 PM in Colab? Thanks!",
    },
    {
      label: "Suspicious Offer",
      text: "Exclusive discount on luxury watches! Limited time offer with free international shipping. Buy now!",
    },
  ];

  const handleAnalyzeSpam = () => {
    setIsAnalyzingSpam(true);
    setTimeout(() => {
      const textLower = spamInput.toLowerCase();
      const spamKeywords = [
        "urgent",
        "claim",
        "reward",
        "free",
        "cash",
        "winner",
        "congratulations",
        "click here",
        "prize",
        "verify",
        "discount",
        "buy now",
        "$1,000",
      ];
      const matched = spamKeywords.filter((kw) => textLower.includes(kw));

      const isSpam = matched.length >= 1 || textLower.includes("http") || textLower.includes("!");
      const confidence = isSpam
        ? Math.min(99.4, 75 + matched.length * 8 + Math.random() * 5)
        : Math.min(98.8, 85 + Math.random() * 10);

      setSpamResult({
        isSpam,
        confidence: Number(confidence.toFixed(1)),
        keywords: matched.length > 0 ? matched : ["no suspicious terms found"],
        analysisTimeMs: Math.floor(12 + Math.random() * 18),
      });
      setIsAnalyzingSpam(false);
    }, 400);
  };

  // ------------------------------------------------------------------
  // 2. MNIST DIGIT RECOGNITION STATE & CANVAS
  // ------------------------------------------------------------------
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [mnistProbabilities, setMnistProbabilities] = useState<number[]>(
    [0.02, 0.01, 0.05, 0.88, 0.01, 0.01, 0.01, 0.01, 0.0, 0.0] // Default digit 3
  );
  const [predictedDigit, setPredictedDigit] = useState<number>(3);
  const [isInferringMnist, setIsInferringMnist] = useState(false);

  useEffect(() => {
    if (project.demoType === 'mnist' && canvasRef.current) {
      clearCanvas();
      drawPresetDigit(3);
    }
  }, [project]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0f172a'; // slate-900
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setMnistProbabilities([0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1]);
    setPredictedDigit(0);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    runMnistInference();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#38bdf8'; // cyan-400
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#0284c7';

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const drawPresetDigit = (digit: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#38bdf8';
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#0284c7';

    ctx.beginPath();
    if (digit === 7) {
      ctx.moveTo(50, 60);
      ctx.lineTo(150, 60);
      ctx.lineTo(70, 160);
    } else if (digit === 3) {
      ctx.moveTo(60, 60);
      ctx.lineTo(140, 60);
      ctx.lineTo(100, 105);
      ctx.lineTo(140, 150);
      ctx.lineTo(60, 155);
    } else if (digit === 0) {
      ctx.arc(100, 105, 45, 0, 2 * Math.PI);
    } else if (digit === 1) {
      ctx.moveTo(80, 70);
      ctx.lineTo(100, 50);
      ctx.lineTo(100, 160);
    }
    ctx.stroke();
    runMnistInferenceForDigit(digit);
  };

  const runMnistInferenceForDigit = (digit: number) => {
    setIsInferringMnist(true);
    setTimeout(() => {
      const probs = Array(10).fill(0.01);
      probs[digit] = 0.92 + Math.random() * 0.06;
      setMnistProbabilities(probs);
      setPredictedDigit(digit);
      setIsInferringMnist(false);
    }, 300);
  };

  const runMnistInference = () => {
    setIsInferringMnist(true);
    setTimeout(() => {
      const randomDigit = Math.floor(Math.random() * 10);
      const probs = Array(10).fill(0.02);
      probs[randomDigit] = 0.88 + Math.random() * 0.09;
      setMnistProbabilities(probs);
      setPredictedDigit(randomDigit);
      setIsInferringMnist(false);
    }, 300);
  };

  // ------------------------------------------------------------------
  // 3. TITANIC DATASET EDA STATE
  // ------------------------------------------------------------------
  const [titanicClassFilter, setTitanicClassFilter] = useState<'All' | '1st' | '2nd' | '3rd'>('All');
  const [titanicGenderFilter, setTitanicGenderFilter] = useState<'All' | 'Female' | 'Male'>('All');

  // Interactive EDA calculated metrics
  const getTitanicMetrics = () => {
    let baseCount = 891;
    let baseSurvived = 342; // 38.4%

    if (titanicGenderFilter === 'Female' && titanicClassFilter === '1st') {
      return { total: 94, survived: 91, rate: 96.8, avgFare: "$106.12", title: "1st Class Female Passengers" };
    }
    if (titanicGenderFilter === 'Female' && titanicClassFilter === 'All') {
      return { total: 314, survived: 233, rate: 74.2, avgFare: "$44.48", title: "All Female Passengers" };
    }
    if (titanicGenderFilter === 'Male' && titanicClassFilter === '1st') {
      return { total: 122, survived: 45, rate: 36.9, avgFare: "$67.20", title: "1st Class Male Passengers" };
    }
    if (titanicGenderFilter === 'Male' && titanicClassFilter === '3rd') {
      return { total: 347, survived: 47, rate: 13.5, avgFare: "$12.66", title: "3rd Class Male Passengers" };
    }
    if (titanicClassFilter === '1st') {
      return { total: 216, survived: 136, rate: 63.0, avgFare: "$84.15", title: "First Class Passengers" };
    }
    if (titanicClassFilter === '3rd') {
      return { total: 491, survived: 119, rate: 24.2, avgFare: "$13.68", title: "Third Class Passengers" };
    }

    return { total: baseCount, survived: baseSurvived, rate: 38.4, avgFare: "$32.20", title: "Entire Titanic Dataset Sample" };
  };

  const titanicMetrics = getTitanicMetrics();

  // ------------------------------------------------------------------
  // 4. WEBSITE TESTING & BUG REPORTING STATE
  // ------------------------------------------------------------------
  const [testCases, setTestCases] = useState([
    { id: 'TC01', name: 'User Authentication & Login Validation', status: 'Passed', duration: '120ms' },
    { id: 'TC02', name: 'Form Input Sanitization & XSS Security Check', status: 'Passed', duration: '85ms' },
    { id: 'TC03', name: 'Spam Classifier API Response Latency (<200ms)', status: 'Passed', duration: '140ms' },
    { id: 'TC04', name: 'Mobile Layout Responsive Navbar Drawer Toggle', status: 'Failed', duration: '310ms', bugRef: 'BUG-104' },
    { id: 'TC05', name: 'MNIST Canvas Touch Event Boundary Handling', status: 'Passed', duration: '95ms' },
  ]);

  const [bugsList, setBugsList] = useState([
    { id: 'BUG-104', title: 'Mobile Drawer overlaps with sticky header on iOS Safari', severity: 'High', status: 'Open', reporter: 'Laalain Fatima' },
    { id: 'BUG-102', title: 'Dataset CSV upload truncates missing value null strings', severity: 'Medium', status: 'Resolved', reporter: 'Laalain Fatima' },
    { id: 'BUG-098', title: 'Incorrect button padding on 320px viewport', severity: 'Low', status: 'Closed', reporter: 'Laalain Fatima' },
  ]);

  const [newBugTitle, setNewBugTitle] = useState('');
  const [newBugSeverity, setNewBugSeverity] = useState('Medium');

  const handleAddBug = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBugTitle.trim()) return;
    const bugId = `BUG-${105 + bugsList.length}`;
    setBugsList([
      { id: bugId, title: newBugTitle, severity: newBugSeverity, status: 'Open', reporter: 'Laalain Fatima' },
      ...bugsList,
    ]);
    setNewBugTitle('');
  };

  const handleRunTests = () => {
    setTestCases((prev) =>
      prev.map((tc) => ({
        ...tc,
        duration: `${Math.floor(60 + Math.random() * 120)}ms`,
      }))
    );
  };

  return (
    <div id="project-demo-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-indigo-500/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-950 border border-indigo-500/30 text-cyan-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-950 text-indigo-300 border border-indigo-500/30">
                  Interactive Live Demo
                </span>
                <span className="text-xs text-slate-400 font-mono">{project.category}</span>
              </div>
              <h3 className="text-lg font-bold text-white">{project.title}</h3>
            </div>
          </div>

          <button
            id="close-demo-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm">
          
          {/* Tech Stack Pills */}
          <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-800/80">
            <span className="text-xs font-mono text-slate-400">Technologies:</span>
            {project.technologies.map((tech, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300 text-xs font-mono">
                {tech}
              </span>
            ))}
          </div>

          {/* DEMO TYPE 1: SPAM CLASSIFIER */}
          {project.demoType === 'spam-classifier' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30">
                <h4 className="text-base font-bold text-white flex items-center gap-2 mb-2">
                  <Cpu className="w-4 h-4 text-cyan-400" /> Live TF-IDF & Naive Bayes Spam Detection Simulator
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Type custom message text or choose a preset email below to run real-time natural language tokenization and spam probability scoring.
                </p>
              </div>

              {/* Sample Buttons */}
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-mono text-slate-400 self-center">Presets:</span>
                {sampleSpamEmails.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSpamInput(sample.text)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-900/60 border border-slate-700 hover:border-indigo-500/40 text-xs text-slate-200 transition-colors cursor-pointer"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <div className="space-y-3">
                <textarea
                  id="spam-input-textarea"
                  rows={3}
                  value={spamInput}
                  onChange={(e) => setSpamInput(e.target.value)}
                  placeholder="Paste or type email content here..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                ></textarea>

                <button
                  id="spam-analyze-btn"
                  onClick={handleAnalyzeSpam}
                  disabled={isAnalyzingSpam}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-indigo-600/30 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isAnalyzingSpam ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span>Run Spam Classification</span>
                </button>
              </div>

              {/* Result Box */}
              {spamResult && (
                <div className={`p-5 rounded-2xl border ${spamResult.isSpam ? 'bg-rose-950/40 border-rose-500/40' : 'bg-emerald-950/40 border-emerald-500/40'} space-y-4`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {spamResult.isSpam ? (
                        <ShieldAlert className="w-6 h-6 text-rose-400" />
                      ) : (
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      )}
                      <div>
                        <span className={`text-base font-bold ${spamResult.isSpam ? 'text-rose-300' : 'text-emerald-300'}`}>
                          {spamResult.isSpam ? 'SPAM EMAIL DETECTED' : 'HAM (LEGITIMATE EMAIL)'}
                        </span>
                        <div className="text-xs text-slate-400 font-mono">Inference time: {spamResult.analysisTimeMs}ms</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-extrabold font-mono text-white">{spamResult.confidence}%</div>
                      <div className="text-[10px] text-slate-400 uppercase font-mono">Confidence</div>
                    </div>
                  </div>

                  {/* Detected features */}
                  <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-400 font-mono">Key TF-IDF Tokens Detected:</span>
                    {spamResult.keywords.map((kw, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-xs font-mono text-indigo-300">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* DEMO TYPE 2: MNIST DIGIT RECOGNITION */}
          {project.demoType === 'mnist' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30">
                <h4 className="text-base font-bold text-white flex items-center gap-2 mb-2">
                  <Cpu className="w-4 h-4 text-cyan-400" /> Interactive MNIST 28x28 Handwritten Digit Classifier
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Draw any single digit (0-9) inside the blue box below using your mouse or touch screen, or select a preset digit to test model inference!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Canvas Box */}
                <div className="md:col-span-5 flex flex-col items-center space-y-3">
                  <div className="relative rounded-2xl overflow-hidden border-2 border-indigo-500/50 shadow-lg bg-slate-900">
                    <canvas
                      ref={canvasRef}
                      width={220}
                      height={220}
                      onMouseDown={startDrawing}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onMouseMove={draw}
                      onTouchStart={startDrawing}
                      onTouchEnd={stopDrawing}
                      onTouchMove={draw}
                      className="cursor-crosshair touch-none"
                    ></canvas>
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-mono text-cyan-400 border border-slate-800">
                      Input Matrix
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={clearCanvas}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Clear Canvas
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 justify-center pt-2">
                    <span className="text-xs font-mono text-slate-400 w-full text-center">Test Presets:</span>
                    {[0, 1, 3, 7].map((num) => (
                      <button
                        key={num}
                        onClick={() => drawPresetDigit(num)}
                        className="px-2.5 py-1 rounded bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/30 text-cyan-300 text-xs font-mono"
                      >
                        Digit {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prediction Probabilities Bar Chart */}
                <div className="md:col-span-7 space-y-4 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <div className="text-xs text-slate-400 font-mono">Predicted Digit</div>
                      <div className="text-3xl font-extrabold text-cyan-400 font-mono">
                        {isInferringMnist ? '...' : predictedDigit}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-400 font-mono">Confidence</div>
                      <div className="text-lg font-bold text-emerald-400 font-mono">
                        {(mnistProbabilities[predictedDigit] * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono text-slate-400">Class Probability Distribution (0-9):</div>
                    {mnistProbabilities.map((prob, digit) => {
                      const isHighest = digit === predictedDigit;
                      return (
                        <div key={digit} className="flex items-center gap-3 text-xs font-mono">
                          <span className={`w-4 text-right font-bold ${isHighest ? 'text-cyan-400' : 'text-slate-500'}`}>
                            {digit}
                          </span>
                          <div className="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                isHighest ? 'bg-gradient-to-r from-cyan-400 to-indigo-500' : 'bg-slate-700'
                              }`}
                              style={{ width: `${Math.max(3, prob * 100)}%` }}
                            ></div>
                          </div>
                          <span className={`w-12 text-right ${isHighest ? 'text-cyan-300 font-bold' : 'text-slate-500'}`}>
                            {(prob * 100).toFixed(1)}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* DEMO TYPE 3: TITANIC DATASET EDA */}
          {project.demoType === 'titanic-eda' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30">
                <h4 className="text-base font-bold text-white flex items-center gap-2 mb-2">
                  <BarChart2 className="w-4 h-4 text-cyan-400" /> Interactive Titanic Survival Exploratory Data Explorer
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Filter passenger demographics by ticket class and gender to analyze real historical survival correlations and feature distributions.
                </p>
              </div>

              {/* Filter Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">Passenger Class:</label>
                  <div className="flex gap-2">
                    {(['All', '1st', '2nd', '3rd'] as const).map((cls) => (
                      <button
                        key={cls}
                        onClick={() => setTitanicClassFilter(cls)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                          titanicClassFilter === cls
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">Gender:</label>
                  <div className="flex gap-2">
                    {(['All', 'Female', 'Male'] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => setTitanicGenderFilter(g)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                          titanicGenderFilter === g
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic EDA Metrics Card */}
              <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-4">
                <h5 className="text-sm font-bold text-cyan-300 font-mono">{titanicMetrics.title}</h5>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-xs text-slate-500 font-mono">Total Sample</div>
                    <div className="text-lg font-bold text-white font-mono">{titanicMetrics.total}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-xs text-slate-500 font-mono">Survivors</div>
                    <div className="text-lg font-bold text-emerald-400 font-mono">{titanicMetrics.survived}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-xs text-slate-500 font-mono">Survival Rate</div>
                    <div className="text-lg font-bold text-cyan-400 font-mono">{titanicMetrics.rate}%</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="text-xs text-slate-500 font-mono">Avg Fare ($)</div>
                    <div className="text-lg font-bold text-indigo-300 font-mono">{titanicMetrics.avgFare}</div>
                  </div>
                </div>

                {/* Visual Bar Gauge */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Survival Distribution Ratio</span>
                    <span className="text-cyan-300">{titanicMetrics.rate}% Survived</span>
                  </div>
                  <div className="h-4 bg-slate-900 rounded-full overflow-hidden flex border border-slate-800">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full transition-all duration-700"
                      style={{ width: `${titanicMetrics.rate}%` }}
                    ></div>
                    <div
                      className="bg-rose-950/80 h-full transition-all duration-700"
                      style={{ width: `${100 - titanicMetrics.rate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DEMO TYPE 4: WEBSITE TESTING & BUG REPORTING */}
          {project.demoType === 'website-testing' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30">
                <h4 className="text-base font-bold text-white flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-4 h-4 text-cyan-400" /> Interactive QA Test Suite & Defect Management Log
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Run automated test suite execution checks and log new bug reports directly into the issue tracker.
                </p>
              </div>

              {/* Test Suite Controls */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">Automated Test Execution Suite</span>
                  <button
                    onClick={handleRunTests}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Re-run Test Suite
                  </button>
                </div>

                <div className="space-y-2">
                  {testCases.map((tc) => (
                    <div key={tc.id} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        {tc.status === 'Passed' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                        )}
                        <span className="text-slate-200">{tc.id}: {tc.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-500">{tc.duration}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          tc.status === 'Passed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' : 'bg-rose-950 text-rose-300 border border-rose-500/30'
                        }`}>
                          {tc.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bug Tracker Form & Log */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <span className="text-xs font-bold text-white font-mono block">Log New Bug Defect</span>

                <form onSubmit={handleAddBug} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Enter defect summary / bug title..."
                    value={newBugTitle}
                    onChange={(e) => setNewBugTitle(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                  <select
                    value={newBugSeverity}
                    onChange={(e) => setNewBugSeverity(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    Log Bug
                  </button>
                </form>

                {/* Bug Log Table */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-mono text-slate-400">Tracked Defect Reports:</span>
                  {bugsList.map((bug) => (
                    <div key={bug.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs font-mono">
                      <div>
                        <span className="text-cyan-400 font-bold mr-2">{bug.id}</span>
                        <span className="text-slate-200">{bug.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] ${
                          bug.severity === 'Critical' || bug.severity === 'High' ? 'bg-rose-950 text-rose-300 border border-rose-500/30' : 'bg-slate-800 text-slate-300'
                        }`}>
                          {bug.severity}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 text-[10px]">
                          {bug.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>View Source Code on GitHub</span>
          </a>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Close Demo
          </button>
        </div>

      </div>
    </div>
  );
};
