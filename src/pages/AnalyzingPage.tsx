import React, { useEffect, useState } from 'react';
import { 
  Globe, 
  CheckCircle2, 
  Loader2, 
  Search, 
  Cpu, 
  Layers, 
  Image as ImageIcon, 
  Zap, 
  FileText,
  Terminal
} from 'lucide-react';

interface AnalyzingPageProps {
  targetUrl: string;
  onAnalysisComplete: (result: any) => void;
  onError: (errorMsg: string) => void;
}

interface StepItem {
  id: number;
  label: string;
  detail: string;
  icon: React.ReactNode;
}

export const AnalyzingPage: React.FC<AnalyzingPageProps> = ({
  targetUrl,
  onAnalysisComplete,
  onError,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(12);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    `[INIT] Initializing crawler instance for: ${targetUrl}`,
    `[DNS] Resolving IPv4/IPv6 domain endpoints...`,
  ]);

  const steps: StepItem[] = [
    { id: 1, label: 'Connecting to website', detail: 'Validating SSL certificate and HTTP status codes', icon: <Globe className="w-5 h-5 text-indigo-400" /> },
    { id: 2, label: 'Crawling pages', detail: 'Extracting DOM tree, HTML payload, and head tags', icon: <Search className="w-5 h-5 text-purple-400" /> },
    { id: 3, label: 'Checking SEO elements', detail: 'Evaluating title, description, headings & canonicals', icon: <Layers className="w-5 h-5 text-violet-400" /> },
    { id: 4, label: 'Analyzing technical performance', detail: 'Measuring Core Web Vitals (FCP, LCP, TBT, CLS)', icon: <Zap className="w-5 h-5 text-amber-400" /> },
    { id: 5, label: 'Checking links and images', detail: 'Auditing image alt text attributes and link integrity', icon: <ImageIcon className="w-5 h-5 text-emerald-400" /> },
    { id: 6, label: 'Calculating SEO score', detail: 'Synthesizing weighted category marks and priority issues', icon: <Cpu className="w-5 h-5 text-teal-400" /> },
    { id: 7, label: 'Generating report', detail: 'Compiling presentation dashboard and PDF metrics', icon: <FileText className="w-5 h-5 text-indigo-400" /> },
  ];

  useEffect(() => {
    let isCancelled = false;

    // Step animation sequencer
    const stepIntervals = [
      { step: 0, pct: 15, log: `[HTTP] TLS 1.3 handshake successful. Response: 200 OK` },
      { step: 1, pct: 30, log: `[DOM] Parsing HTML document structure (AST tree)...` },
      { step: 2, pct: 45, log: `[SEO] Inspecting <title>, <meta description>, and H1-H6 tags...` },
      { step: 3, pct: 65, log: `[VITALS] Measuring simulated FCP, LCP, CLS, and blocking threads...` },
      { step: 4, pct: 80, log: `[MEDIA] Scanning <img> alt tags and validating internal anchor hrefs...` },
      { step: 5, pct: 92, log: `[SCORING] Applying proprietary SEO audit weighted scoring formula...` },
      { step: 6, pct: 99, log: `[REPORT] Finalizing audit datasets and actionable recommendations...` },
    ];

    stepIntervals.forEach((item, index) => {
      setTimeout(() => {
        if (!isCancelled) {
          setCurrentStepIndex(item.step);
          setProgressPercent(item.pct);
          setTerminalLogs(prev => [...prev, item.log]);
        }
      }, index * 700);
    });

    // Actual Backend API Request
    const runAnalysis = async () => {
      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: targetUrl }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.error || `Server responded with HTTP ${response.status}`);
        }

        const data = await response.json();

        // Hold slightly to finish the nice animation
        setTimeout(() => {
          if (!isCancelled) {
            setProgressPercent(100);
            setTimeout(() => {
              onAnalysisComplete(data);
            }, 600);
          }
        }, 3200);
      } catch (err: any) {
        console.error('Analysis error:', err);
        if (!isCancelled) {
          onError(err.message || 'Could not complete website analysis. Please verify the URL.');
        }
      }
    };

    runAnalysis();

    return () => {
      isCancelled = true;
    };
  }, [targetUrl, onAnalysisComplete, onError]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0b10] flex flex-col items-center justify-center p-4 sm:p-6 transition-colors">
      <div className="w-full max-w-2xl bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
        
        {/* Animated Scanner Top Pulse */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-100 dark:bg-[#1b1e2b] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Header with target URL */}
        <div className="text-center mb-8">
          <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/25 mb-4">
            <Search className="w-8 h-8 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-indigo-500"></span>
            </span>
          </div>

          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Auditing Website in Real-Time
          </h2>
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-1 truncate max-w-md mx-auto">
            {targetUrl}
          </p>

          {/* Progress Bar & Percentage */}
          <div className="mt-4 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-gray-400">
            <span>Scan Progress</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{progressPercent}%</span>
          </div>
          <div className="mt-1.5 w-full bg-slate-100 dark:bg-[#1b1e2b] h-2.5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 7 Required Steps Checklist */}
        <div className="space-y-3 mb-8">
          {steps.map((step, idx) => {
            const isCompleted = currentStepIndex > idx;
            const isCurrent = currentStepIndex === idx;

            return (
              <div
                key={step.id}
                className={`flex items-center justify-between p-3 rounded-2xl border transition-all duration-300 ${
                  isCurrent
                    ? 'bg-indigo-50/80 dark:bg-indigo-500/10 border-indigo-300 dark:border-indigo-500/30 shadow-xs'
                    : isCompleted
                    ? 'bg-slate-50/60 dark:bg-[#1b1e2b] border-slate-200 dark:border-gray-800'
                    : 'bg-transparent border-transparent opacity-40'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2 rounded-xl bg-white dark:bg-[#11131a] border border-slate-200/80 dark:border-gray-700 shadow-2xs">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {step.label}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-gray-400">
                      {step.detail}
                    </p>
                  </div>
                </div>

                {/* Status Indicator */}
                <div>
                  {isCompleted && (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" /> Pass
                    </span>
                  )}
                  {isCurrent && (
                    <span className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 animate-pulse">
                      <Loader2 className="w-4 h-4 animate-spin" /> Checking
                    </span>
                  )}
                  {!isCompleted && !isCurrent && (
                    <span className="text-xs text-slate-400 dark:text-gray-500 font-medium">Pending</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Crawler Terminal Logs */}
        <div className="rounded-2xl bg-[#0a0b10] text-gray-300 p-4 border border-gray-800 font-mono text-xs shadow-inner">
          <div className="flex items-center gap-2 pb-2 mb-2 border-b border-gray-800 text-[11px] text-gray-500 font-bold">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>LIVE CRAWLER DIAGNOSTICS STREAM</span>
          </div>
          <div className="space-y-1 max-h-24 overflow-y-auto">
            {terminalLogs.map((log, i) => (
              <div key={i} className="text-gray-400 flex items-start gap-2">
                <span className="text-emerald-400 shrink-0">›</span>
                <span className="truncate">{log}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
