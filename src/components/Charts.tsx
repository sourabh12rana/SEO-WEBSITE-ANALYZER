import React from 'react';
import { SEOAuditResult } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, BarChart3, PieChart } from 'lucide-react';

interface ChartsProps {
  audit: SEOAuditResult;
}

export const CategoryScoreBarChart: React.FC<{ audit: SEOAuditResult }> = ({ audit }) => {
  const categories = [
    { label: 'On-Page SEO', score: audit.categoryScores.onPage, color: 'bg-indigo-500' },
    { label: 'Technical SEO', score: audit.categoryScores.technical, color: 'bg-purple-500' },
    { label: 'Performance', score: audit.categoryScores.performance, color: 'bg-emerald-500' },
    { label: 'Mobile Optimization', score: audit.categoryScores.mobile, color: 'bg-violet-500' },
    { label: 'Security', score: audit.categoryScores.security, color: 'bg-teal-500' },
  ];

  return (
    <div className="bg-white dark:bg-[#11131a] rounded-2xl border border-slate-200 dark:border-gray-800 p-5 shadow-sm">
      <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4 flex items-center gap-2">
        <BarChart3 className="w-4 h-4 text-indigo-400" />
        Category Score Comparison
      </h3>

      <div className="space-y-3.5">
        {categories.map(cat => (
          <div key={cat.label}>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-gray-300 mb-1">
              <span>{cat.label}</span>
              <span>{cat.score}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-[#1b1e2b] h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-800 ease-out ${cat.color}`}
                style={{ width: `${cat.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const IssuesDistributionChart: React.FC<{ audit: SEOAuditResult }> = ({ audit }) => {
  const total = audit.summary.totalChecks || 1;
  const passedPct = Math.round((audit.summary.passedCount / total) * 100);
  const warningPct = Math.round((audit.summary.warningCount / total) * 100);
  const criticalPct = Math.round((audit.summary.criticalCount / total) * 100);

  return (
    <div className="bg-white dark:bg-[#11131a] rounded-2xl border border-slate-200 dark:border-gray-800 p-5 shadow-sm">
      <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4 flex items-center gap-2">
        <PieChart className="w-4 h-4 text-purple-400" />
        Audit Signals Distribution
      </h3>

      {/* Segmented Bar */}
      <div className="w-full h-4 rounded-full overflow-hidden flex bg-slate-100 dark:bg-[#1b1e2b]">
        <div style={{ width: `${passedPct}%` }} className="bg-emerald-500" title={`Passed: ${audit.summary.passedCount}`} />
        <div style={{ width: `${warningPct}%` }} className="bg-amber-500" title={`Warnings: ${audit.summary.warningCount}`} />
        <div style={{ width: `${criticalPct}%` }} className="bg-rose-500" title={`Critical: ${audit.summary.criticalCount}`} />
      </div>

      <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-gray-800 text-center">
        <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20">
          <div className="flex items-center justify-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold text-base">
            <CheckCircle2 className="w-4 h-4" /> {audit.summary.passedCount}
          </div>
          <p className="text-[11px] text-emerald-600/80 dark:text-emerald-400/80 font-medium">Passed</p>
        </div>

        <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20">
          <div className="flex items-center justify-center gap-1 text-amber-700 dark:text-amber-400 font-bold text-base">
            <AlertTriangle className="w-4 h-4" /> {audit.summary.warningCount}
          </div>
          <p className="text-[11px] text-amber-600/80 dark:text-amber-400/80 font-medium">Warnings</p>
        </div>

        <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-red-500/10 border border-rose-100 dark:border-red-500/20">
          <div className="flex items-center justify-center gap-1 text-rose-700 dark:text-red-400 font-bold text-base">
            <XCircle className="w-4 h-4" /> {audit.summary.criticalCount}
          </div>
          <p className="text-[11px] text-rose-600/80 dark:text-red-400/80 font-medium">Critical</p>
        </div>
      </div>
    </div>
  );
};

export const ResourceBreakdownChart: React.FC<{ audit: SEOAuditResult }> = ({ audit }) => {
  const { resources } = audit.performanceDetails;
  const total = resources.totalKb || 1;

  const items = [
    { label: 'JavaScript', kb: resources.jsKb, color: 'bg-amber-500' },
    { label: 'Images', kb: resources.imagesKb, color: 'bg-indigo-500' },
    { label: 'CSS', kb: resources.cssKb, color: 'bg-purple-500' },
    { label: 'HTML', kb: resources.htmlKb, color: 'bg-emerald-500' },
    { label: 'Fonts', kb: resources.fontsKb, color: 'bg-teal-500' },
  ];

  return (
    <div className="bg-white dark:bg-[#11131a] rounded-2xl border border-slate-200 dark:border-gray-800 p-5 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          Page Weight & Resource Payloads
        </h3>
        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 px-2.5 py-0.5 rounded-full">
          Total: {total} KB
        </span>
      </div>

      {/* Multi-color payload bar */}
      <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-100 dark:bg-[#1b1e2b] mb-4">
        {items.map(item => (
          <div
            key={item.label}
            style={{ width: `${(item.kb / total) * 100}%` }}
            className={item.color}
            title={`${item.label}: ${item.kb} KB`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
        {items.map(item => (
          <div key={item.label} className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
            <span className="text-slate-600 dark:text-gray-400 font-medium truncate">{item.label}:</span>
            <span className="font-bold text-slate-800 dark:text-gray-200">{item.kb} KB</span>
          </div>
        ))}
      </div>
    </div>
  );
};
