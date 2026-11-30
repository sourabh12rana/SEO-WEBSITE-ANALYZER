import React, { useState } from 'react';
import { Layers, ChevronDown, ChevronRight, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

interface HeadingsTreeProps {
  headings: {
    h1Count: number;
    h2Count: number;
    h3Count: number;
    h4Count: number;
    h5Count: number;
    h6Count: number;
    h1List: string[];
    h2List: string[];
    status: 'pass' | 'warning' | 'fail';
    recommendation: string;
  };
}

export const HeadingsTree: React.FC<HeadingsTreeProps> = ({ headings }) => {
  const [expanded, setExpanded] = useState(true);

  const tagsSummary = [
    { tag: 'H1', count: headings.h1Count, color: 'bg-indigo-600 text-white' },
    { tag: 'H2', count: headings.h2Count, color: 'bg-purple-600 text-white' },
    { tag: 'H3', count: headings.h3Count, color: 'bg-violet-600 text-white' },
    { tag: 'H4', count: headings.h4Count, color: 'bg-slate-700 text-white' },
    { tag: 'H5', count: headings.h5Count, color: 'bg-slate-600 text-white' },
    { tag: 'H6', count: headings.h6Count, color: 'bg-slate-500 text-white' },
  ];

  return (
    <div className="bg-white dark:bg-[#11131a] rounded-2xl border border-slate-200 dark:border-gray-800 p-5 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-gray-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Heading Hierarchy & Semantic Architecture
            </h3>
            <p className="text-xs text-slate-500 dark:text-gray-400">
              Evaluates H1-H6 tags distribution and nesting order
            </p>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1b1e2b]"
        >
          {expanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>

      {/* Heading Tags Pills */}
      <div className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2">
        {tagsSummary.map(item => (
          <div
            key={item.tag}
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0a0b10] border border-slate-200 dark:border-gray-800 text-center"
          >
            <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${item.color} mb-1 shadow-2xs`}>
              {item.tag}
            </span>
            <div className="text-lg font-black text-slate-800 dark:text-gray-100">
              {item.count}
            </div>
          </div>
        ))}
      </div>

      {/* Recommendation Banner */}
      <div className={`mt-4 p-3.5 rounded-xl border flex items-start gap-2.5 text-xs ${
        headings.status === 'pass'
          ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 text-emerald-800 dark:text-emerald-300'
          : headings.status === 'warning'
          ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20 text-amber-800 dark:text-amber-300'
          : 'bg-rose-50 dark:bg-red-500/10 border-rose-200 dark:border-red-500/20 text-rose-800 dark:text-red-300'
      }`}>
        {headings.status === 'pass' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />}
        {headings.status === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />}
        {headings.status === 'fail' && <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />}
        <div>
          <span className="font-bold">Heading Status: </span>
          {headings.recommendation}
        </div>
      </div>

      {/* Expanded Tree View */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-gray-800 space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-400 mb-2">
            Discovered Headings Tree
          </h4>

          {headings.h1List.length === 0 ? (
            <div className="text-xs text-rose-600 dark:text-red-400 font-medium py-2 px-3 bg-rose-50 dark:bg-red-500/10 rounded-lg border border-red-500/20">
              ⚠️ No H1 tag detected on page. Add a primary &lt;h1&gt; tag at the top of content.
            </div>
          ) : (
            headings.h1List.map((h1, i) => (
              <div key={i} className="flex items-start gap-2 text-xs bg-indigo-50/60 dark:bg-indigo-500/10 p-2.5 rounded-xl border border-indigo-100 dark:border-indigo-500/20">
                <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold shrink-0">
                  H1
                </span>
                <span className="font-semibold text-slate-800 dark:text-gray-200">{h1}</span>
              </div>
            ))
          )}

          {headings.h2List.slice(0, 6).map((h2, i) => (
            <div key={i} className="ml-4 flex items-start gap-2 text-xs bg-slate-50 dark:bg-[#0a0b10] p-2 rounded-xl border border-slate-200/60 dark:border-gray-800">
              <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-bold shrink-0">
                H2
              </span>
              <span className="text-slate-700 dark:text-gray-300 truncate">{h2}</span>
            </div>
          ))}

          {headings.h2List.length > 6 && (
            <p className="text-[11px] text-slate-500 dark:text-gray-500 italic ml-4">
              + {headings.h2List.length - 6} more H2 subheadings found.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
