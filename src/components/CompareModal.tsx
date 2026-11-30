import React from 'react';
import { X, TrendingUp, TrendingDown } from 'lucide-react';
import { SEOAuditResult } from '../types';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  auditA: SEOAuditResult;
  auditB: SEOAuditResult;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  auditA,
  auditB,
}) => {
  if (!isOpen || !auditA || !auditB) return null;

  const getDeltaBadge = (valA: number, valB: number) => {
    const diff = valB - valA;
    if (diff > 0) {
      return (
        <span className="inline-flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-2 py-0.5 rounded-md">
          <TrendingUp className="w-3 h-3 mr-1" /> +{diff}%
        </span>
      );
    }
    if (diff < 0) {
      return (
        <span className="inline-flex items-center text-xs font-bold text-rose-600 dark:text-red-400 bg-rose-50 dark:bg-red-500/10 border border-rose-200 dark:border-red-500/20 px-2 py-0.5 rounded-md">
          <TrendingDown className="w-3 h-3 mr-1" /> {diff}%
        </span>
      );
    }
    return <span className="text-xs text-slate-400 dark:text-gray-500 font-medium">No Change</span>;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 hover:bg-slate-100 dark:hover:bg-[#1b1e2b] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 px-3 py-1 rounded-full">
            Comparative Benchmark
          </span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-2">
            Side-by-Side Website SEO Comparison
          </h2>
          <p className="text-sm text-slate-500 dark:text-gray-400">
            Compare domain optimization scores, Core Web Vitals, and issues across two audits.
          </p>
        </div>

        {/* Header Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Site A */}
          <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-[#1b1e2b] border border-indigo-100 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase">Website A (Baseline)</span>
              <span className="text-xs text-slate-400 dark:text-gray-500">{new Date(auditA.analyzedAt).toLocaleDateString()}</span>
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white truncate mt-1">
              {auditA.domain}
            </h3>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">{auditA.overallScore}</span>
              <span className="text-xs text-slate-500 dark:text-gray-400 font-medium">/ 100 ({auditA.status})</span>
            </div>
          </div>

          {/* Site B */}
          <div className="p-4 rounded-2xl bg-purple-50/50 dark:bg-[#1b1e2b] border border-purple-100 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-700 dark:text-purple-400 uppercase">Website B (Comparison)</span>
              <span className="text-xs text-slate-400 dark:text-gray-500">{new Date(auditB.analyzedAt).toLocaleDateString()}</span>
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white truncate mt-1">
              {auditB.domain}
            </h3>
            <div className="mt-3 flex items-baseline justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-purple-600 dark:text-purple-400">{auditB.overallScore}</span>
                <span className="text-xs text-slate-500 dark:text-gray-400 font-medium">/ 100 ({auditB.status})</span>
              </div>
              {getDeltaBadge(auditA.overallScore, auditB.overallScore)}
            </div>
          </div>
        </div>

        {/* Category Comparison Table */}
        <div className="rounded-2xl border border-slate-200 dark:border-gray-800 overflow-hidden mb-6">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-[#1b1e2b] border-b border-slate-200 dark:border-gray-800 text-slate-700 dark:text-gray-300 uppercase font-bold">
              <tr>
                <th className="py-3 px-4">Audit Category</th>
                <th className="py-3 px-4">{auditA.domain}</th>
                <th className="py-3 px-4">{auditB.domain}</th>
                <th className="py-3 px-4 text-right">Differential</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-gray-800 text-slate-700 dark:text-gray-300">
              <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">On-Page SEO</td>
                <td className="py-3 px-4 font-bold">{auditA.categoryScores.onPage}%</td>
                <td className="py-3 px-4 font-bold">{auditB.categoryScores.onPage}%</td>
                <td className="py-3 px-4 text-right">{getDeltaBadge(auditA.categoryScores.onPage, auditB.categoryScores.onPage)}</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Technical SEO</td>
                <td className="py-3 px-4 font-bold">{auditA.categoryScores.technical}%</td>
                <td className="py-3 px-4 font-bold">{auditB.categoryScores.technical}%</td>
                <td className="py-3 px-4 text-right">{getDeltaBadge(auditA.categoryScores.technical, auditB.categoryScores.technical)}</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Performance & Vitals</td>
                <td className="py-3 px-4 font-bold">{auditA.categoryScores.performance}%</td>
                <td className="py-3 px-4 font-bold">{auditB.categoryScores.performance}%</td>
                <td className="py-3 px-4 text-right">{getDeltaBadge(auditA.categoryScores.performance, auditB.categoryScores.performance)}</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Mobile Optimization</td>
                <td className="py-3 px-4 font-bold">{auditA.categoryScores.mobile}%</td>
                <td className="py-3 px-4 font-bold">{auditB.categoryScores.mobile}%</td>
                <td className="py-3 px-4 text-right">{getDeltaBadge(auditA.categoryScores.mobile, auditB.categoryScores.mobile)}</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">Security & Encryption</td>
                <td className="py-3 px-4 font-bold">{auditA.categoryScores.security}%</td>
                <td className="py-3 px-4 font-bold">{auditB.categoryScores.security}%</td>
                <td className="py-3 px-4 text-right">{getDeltaBadge(auditA.categoryScores.security, auditB.categoryScores.security)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Speed & Critical Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center mb-6">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
            <span className="text-[11px] text-slate-500 dark:text-gray-400 font-semibold block">LCP Metric</span>
            <div className="text-sm font-bold text-slate-800 dark:text-white mt-1">
              {auditA.performanceDetails.lcp.formatted} vs {auditB.performanceDetails.lcp.formatted}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
            <span className="text-[11px] text-slate-500 dark:text-gray-400 font-semibold block">Word Count</span>
            <div className="text-sm font-bold text-slate-800 dark:text-white mt-1">
              {auditA.onPageDetails.content.wordCount} vs {auditB.onPageDetails.content.wordCount}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
            <span className="text-[11px] text-slate-500 dark:text-gray-400 font-semibold block">Images Alt Missing</span>
            <div className="text-sm font-bold text-slate-800 dark:text-white mt-1">
              {auditA.onPageDetails.images.missingAlt} vs {auditB.onPageDetails.images.missingAlt}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
            <span className="text-[11px] text-slate-500 dark:text-gray-400 font-semibold block">Critical Issues</span>
            <div className="text-sm font-bold text-slate-800 dark:text-white mt-1">
              {auditA.summary.criticalCount} vs {auditB.summary.criticalCount}
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
          >
            Close Comparison
          </button>
        </div>

      </div>
    </div>
  );
};
