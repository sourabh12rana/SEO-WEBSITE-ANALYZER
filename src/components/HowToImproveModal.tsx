import React, { useState } from 'react';
import { 
  IssueItem, 
  ImprovementDetails 
} from '../types';
import { getImprovementForIssue } from '../utils/improvementGuide';
import confetti from 'canvas-confetti';
import { 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Check, 
  Copy, 
  Layers, 
  HelpCircle, 
  ShieldCheck, 
  ArrowRight,
  Code2,
  Terminal,
  ExternalLink,
  RotateCcw
} from 'lucide-react';

interface HowToImproveModalProps {
  issue: IssueItem | null;
  domain: string;
  url: string;
  isOpen: boolean;
  onClose: () => void;
  isResolved?: boolean;
  onToggleResolved?: (issueId: string) => void;
  onReAnalyze?: (url: string) => void;
}

export const HowToImproveModal: React.FC<HowToImproveModalProps> = ({
  issue,
  domain,
  url,
  isOpen,
  onClose,
  isResolved = false,
  onToggleResolved,
  onReAnalyze,
}) => {
  const [activeTab, setActiveTab] = useState<'mistake' | 'steps' | 'platforms' | 'code' | 'verify'>('mistake');
  const [platformTab, setPlatformTab] = useState<'wordpress' | 'shopify' | 'nextjs' | 'htmlApacheNginx'>('wordpress');
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen || !issue) return null;

  const details: ImprovementDetails = getImprovementForIssue(issue, domain, url);

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    }
  };

  const handleToggleResolved = () => {
    if (onToggleResolved) {
      onToggleResolved(issue.id);
      if (!isResolved) {
        try {
          confetti({
            particleCount: 60,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore if confetti unavailable
        }
      }
    }
  };

  const priorityColors = {
    critical: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900',
    important: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900',
    moderate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/60 dark:text-yellow-300 border-yellow-200 dark:border-yellow-900',
    passed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="w-full max-w-3xl bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] my-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-slate-100 dark:border-gray-800 flex items-start justify-between gap-4 bg-slate-50/80 dark:bg-[#151822]/80">
          <div className="space-y-1.5 max-w-xl">
            {/* Meta Tags Row */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${priorityColors[issue.priority]}`}>
                {issue.priority} Issue
              </span>

              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-200/80 dark:bg-[#1b1e2b] text-slate-700 dark:text-gray-300">
                {issue.category}
              </span>

              <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-gray-400">
                <Clock className="w-3 h-3 text-slate-400" />
                Est. {details.timeEstimate}
              </span>

              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-500/20">
                <TrendingUp className="w-3 h-3" />
                +{details.scoreBoostPoints} pts potential boost
              </span>
            </div>

            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {issue.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-gray-400">
              Audit diagnostic and step-by-step remediation guide for <strong className="text-slate-700 dark:text-gray-200">{domain}</strong>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 hover:bg-slate-200/50 dark:hover:bg-gray-800 transition-colors cursor-pointer shrink-0"
            title="Close Guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Resolution Banner */}
        {isResolved && (
          <div className="bg-emerald-50 dark:bg-emerald-500/10 border-b border-emerald-200 dark:border-emerald-500/20 px-6 py-2.5 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Marked as Resolved in your checklist! (+{details.scoreBoostPoints} points simulated)</span>
            </div>
            <button
              onClick={handleToggleResolved}
              className="text-[11px] font-semibold underline hover:text-emerald-950 dark:hover:text-white cursor-pointer"
            >
              Undo
            </button>
          </div>
        )}

        {/* Tab Sub-Navigation */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-slate-100 dark:border-gray-800 bg-white dark:bg-[#11131a] overflow-x-auto no-scrollbar">
          {[
            { id: 'mistake', label: '1. What Is Our Mistake?', icon: <AlertTriangle className="w-3.5 h-3.5 text-rose-500" /> },
            { id: 'steps', label: '2. How to Improve (Steps)', icon: <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" /> },
            { id: 'platforms', label: '3. Platform Guides', icon: <Layers className="w-3.5 h-3.5 text-purple-500" /> },
            { id: 'code', label: '4. Code Solution', icon: <Code2 className="w-3.5 h-3.5 text-teal-500" /> },
            { id: 'verify', label: '5. How to Verify', icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2.5 rounded-t-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer border-b-2 ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-500/10'
                  : 'border-transparent text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-gray-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white dark:bg-[#11131a]">
          
          {/* TAB 1: WHAT IS OUR MISTAKE? */}
          {activeTab === 'mistake' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              
              {/* Highlight Box: Exact Mistake Detected */}
              <div className="p-5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/40 space-y-2">
                <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  What Went Wrong On This Website
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {details.mistakeSummary}
                </h3>
                <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed pt-1">
                  <strong>Audited diagnostic: </strong>
                  {issue.explanation}
                </p>
              </div>

              {/* Box: Why It Hurts Search Rankings */}
              <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 space-y-2">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <TrendingUp className="w-4 h-4" />
                  Why This Hurting Your Rankings & Traffic
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-gray-300 leading-relaxed font-medium">
                  {details.whyItHurts}
                </p>
              </div>

              {/* Technical Context Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/60 dark:border-gray-800">
                  <span className="text-slate-500 dark:text-gray-400 font-medium block">Audited URL</span>
                  <span className="font-mono text-slate-900 dark:text-white font-bold truncate block mt-0.5" title={url}>
                    {url}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/60 dark:border-gray-800">
                  <span className="text-slate-500 dark:text-gray-400 font-medium block">Difficulty Level</span>
                  <span className="text-slate-900 dark:text-white font-bold block mt-0.5">
                    {details.difficulty} Fix
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/60 dark:border-gray-800">
                  <span className="text-slate-500 dark:text-gray-400 font-medium block">Target Score Gain</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold block mt-0.5">
                    +{details.scoreBoostPoints} Points
                  </span>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setActiveTab('steps')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
                >
                  <span>See How to Fix This Mistake</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: STEP-BY-STEP FIX GUIDE */}
          {activeTab === 'steps' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Step-by-Step Action Plan to Resolve This Error
                </h3>
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                  Follow these instructions in order to correct the issue on your website.
                </p>
              </div>

              <div className="space-y-3">
                {details.steps.map((step, idx) => (
                  <div 
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/70 dark:border-gray-800 flex items-start gap-3.5"
                  >
                    <div className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-gray-200 leading-relaxed font-medium">
                      {step}
                    </div>
                  </div>
                ))}
              </div>

              {/* Code Snippet Preview in Steps */}
              {details.codeSolution && (
                <div className="mt-4 p-4 rounded-2xl bg-[#0a0b10] border border-gray-800 text-gray-200 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-gray-400">
                    <span>QUICK SNIPPET REFERENCE</span>
                    <button
                      onClick={() => handleCopyCode(details.codeSolution!)}
                      className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 cursor-pointer"
                    >
                      {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="text-xs font-mono overflow-x-auto text-emerald-300 p-2 bg-black/40 rounded-xl">
                    <code>{details.codeSolution}</code>
                  </pre>
                </div>
              )}

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setActiveTab('mistake')}
                  className="text-xs font-bold text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                >
                  ← Back to Mistake Explanation
                </button>
                <button
                  onClick={() => setActiveTab('platforms')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
                >
                  <span>Platform Guides (WordPress, Shopify, Next.js)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}

          {/* TAB 3: PLATFORM SPECIFIC GUIDES */}
          {activeTab === 'platforms' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Platform-Specific Fix Instructions
                </h3>
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                  Select your content management system or web framework for tailored instructions.
                </p>
              </div>

              {/* Platform Selector Tabs */}
              <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-[#1b1e2b] border border-slate-200/60 dark:border-gray-800">
                {[
                  { id: 'wordpress', label: 'WordPress (Yoast / RankMath)', icon: 'WP' },
                  { id: 'shopify', label: 'Shopify Store', icon: '🛍️' },
                  { id: 'nextjs', label: 'Next.js / React', icon: '⚛️' },
                  { id: 'htmlApacheNginx', label: 'HTML / Nginx / Apache', icon: '🌐' },
                ].map(plat => (
                  <button
                    key={plat.id}
                    onClick={() => setPlatformTab(plat.id as any)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                      platformTab === plat.id
                        ? 'bg-white dark:bg-[#11131a] text-indigo-600 dark:text-indigo-400 shadow-xs'
                        : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>{plat.icon}</span>
                    <span>{plat.label}</span>
                  </button>
                ))}
              </div>

              {/* Platform Instructions Box */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/80 dark:border-gray-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                  <span className="uppercase tracking-wider text-[11px] text-indigo-600 dark:text-indigo-400">
                    Fix Guide for {platformTab.toUpperCase()}
                  </span>
                  <button
                    onClick={() => handleCopyCode(details.platforms[platformTab] || '')}
                    className="flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Instructions</span>
                  </button>
                </div>
                
                <div className="text-xs sm:text-sm font-mono whitespace-pre-line text-slate-700 dark:text-gray-200 bg-white dark:bg-[#11131a] p-4 rounded-xl border border-slate-200/60 dark:border-gray-800 leading-relaxed">
                  {details.platforms[platformTab] || 'No specific platform guidelines necessary; apply standard HTML/server code.'}
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setActiveTab('steps')}
                  className="text-xs font-bold text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                >
                  ← Back to Action Steps
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
                >
                  <span>Ready-to-Use Code Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}

          {/* TAB 4: CODE SOLUTION */}
          {activeTab === 'code' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Copy-Paste Code Solution
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                    Pre-configured with values for <strong className="text-slate-700 dark:text-gray-300">{domain}</strong>.
                  </p>
                </div>

                <button
                  onClick={() => handleCopyCode(details.codeSolution || issue.codeSnippet || '')}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? 'Code Copied!' : 'Copy Code Solution'}</span>
                </button>
              </div>

              {/* Code Box */}
              <div className="relative rounded-2xl bg-[#0a0b10] border border-gray-800 text-gray-200 p-5 font-mono text-xs overflow-x-auto shadow-inner">
                <div className="text-[10px] text-gray-500 font-bold mb-2 uppercase tracking-wider flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Production-Ready Fix</span>
                </div>
                <pre className="text-emerald-400 leading-relaxed">
                  <code>{details.codeSolution || issue.codeSnippet || `<!-- No specific snippet required. Follow action steps. -->`}</code>
                </pre>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setActiveTab('platforms')}
                  className="text-xs font-bold text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                >
                  ← Back to Platform Guides
                </button>
                <button
                  onClick={() => setActiveTab('verify')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
                >
                  <span>How to Verify Fix</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}

          {/* TAB 5: HOW TO VERIFY */}
          {activeTab === 'verify' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  How to Verify That the Mistake Is Fixed
                </h3>
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                  Confirm your implementation before closing the issue.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40 space-y-3">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  Testing & Verification Procedure
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-gray-200 leading-relaxed font-medium">
                  {details.verificationMethod}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/70 dark:border-gray-800 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    Have you completed this fix on {domain}?
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-gray-400">
                    Marking it resolved updates your audit score simulator and progress checklist.
                  </p>
                </div>

                <button
                  onClick={handleToggleResolved}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                    isResolved
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isResolved ? 'Marked as Fixed ✓' : 'Mark as Fixed'}</span>
                </button>
              </div>

              {onReAnalyze && (
                <div className="pt-2 flex justify-center">
                  <button
                    onClick={() => {
                      onClose();
                      onReAnalyze(url);
                    }}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-[#1b1e2b] text-slate-700 dark:text-gray-200 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-indigo-500" />
                    <span>Re-Analyze {domain} Live to Verify All Checks</span>
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="px-6 py-4 border-t border-slate-100 dark:border-gray-800 bg-slate-50/80 dark:bg-[#151822]/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleResolved}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                isResolved
                  ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30'
                  : 'bg-white dark:bg-[#11131a] text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-[#1b1e2b]'
              }`}
            >
              <CheckCircle2 className={`w-3.5 h-3.5 ${isResolved ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
              <span>{isResolved ? 'Resolved ✓' : 'Mark as Fixed'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-200/80 dark:bg-[#1b1e2b] hover:bg-slate-300 dark:hover:bg-gray-800 text-slate-700 dark:text-gray-200 text-xs font-bold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
