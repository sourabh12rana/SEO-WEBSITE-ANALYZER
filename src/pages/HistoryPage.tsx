import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { SEOAuditResult } from '../types';
import { exportAuditToPdf } from '../utils/pdfGenerator';
import { 
  History, 
  Search, 
  Trash2, 
  FileDown, 
  Eye, 
  ArrowRight, 
  TrendingUp, 
  CheckSquare,
  Square
} from 'lucide-react';

interface HistoryPageProps {
  onSelectAudit: (audit: SEOAuditResult) => void;
  onOpenCompare: (auditA: SEOAuditResult, auditB: SEOAuditResult) => void;
  onNavigateHome: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  onSelectAudit,
  onOpenCompare,
  onNavigateHome,
}) => {
  const { savedAudits, deleteAudit, comparisonQueue, toggleComparison, clearComparison } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAudits = savedAudits.filter(a =>
    a.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCompareClick = () => {
    if (comparisonQueue.length === 2) {
      onOpenCompare(comparisonQueue[0], comparisonQueue[1]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0b10] py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 px-3 py-1 rounded-full">
              Audit Archive
            </span>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mt-2">
              Website Audit History
            </h1>
            <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
              Review past audits, track SEO score improvements over time, and compare competitor benchmarks.
            </p>
          </div>

          <button
            onClick={onNavigateHome}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm shadow-indigo-500/25 transition-all flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <span>+ Audit New Website</span>
          </button>
        </div>

        {/* Search & Compare Toolbar */}
        <div className="bg-white dark:bg-[#11131a] rounded-2xl border border-slate-200 dark:border-gray-800 p-4 mb-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search audited domains..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-[#1b1e2b] text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Compare Toolbar */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <span className="text-xs text-slate-500 dark:text-gray-400 font-medium">
              Selected for Compare: <span className="font-bold text-indigo-600 dark:text-indigo-400">{comparisonQueue.length}/2</span>
            </span>
            {comparisonQueue.length === 2 && (
              <button
                onClick={handleCompareClick}
                className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs shadow-indigo-500/25 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Compare Selected</span>
              </button>
            )}
            {comparisonQueue.length > 0 && (
              <button
                onClick={clearComparison}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Audits Table */}
        {filteredAudits.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 p-8">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center mx-auto mb-3">
              <History className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">No Audits Found</h3>
            <p className="text-xs text-slate-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
              Run your first website audit from the home scanner to start archiving reports.
            </p>
            <button
              onClick={onNavigateHome}
              className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 cursor-pointer"
            >
              Analyze a Website
            </button>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-[#1b1e2b] border-b border-slate-200 dark:border-gray-800 text-slate-700 dark:text-gray-300 uppercase font-bold">
                  <tr>
                    <th className="py-3.5 px-4 w-10">Compare</th>
                    <th className="py-3.5 px-4">Website URL / Domain</th>
                    <th className="py-3.5 px-4">Audit Date</th>
                    <th className="py-3.5 px-4">Overall Score</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-gray-800 text-slate-700 dark:text-gray-300">
                  {filteredAudits.map(audit => {
                    const isSelected = comparisonQueue.some(a => a.id === audit.id);

                    return (
                      <tr
                        key={audit.id}
                        className={`hover:bg-slate-50/60 dark:hover:bg-[#1b1e2b]/50 transition-colors ${
                          isSelected ? 'bg-indigo-50/40 dark:bg-indigo-500/10' : ''
                        }`}
                      >
                        {/* Compare checkbox */}
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => toggleComparison(audit)}
                            className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
                            title="Select for comparison"
                          >
                            {isSelected ? (
                              <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                            ) : (
                              <Square className="w-4 h-4" />
                            )}
                          </button>
                        </td>

                        {/* Domain */}
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span>{audit.domain}</span>
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-gray-400 truncate max-w-xs block font-mono">
                            {audit.url}
                          </span>
                        </td>

                        {/* Date */}
                        <td className="py-3.5 px-4 text-slate-500 dark:text-gray-400">
                          {new Date(audit.analyzedAt).toLocaleDateString()} at{' '}
                          {new Date(audit.analyzedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>

                        {/* Score */}
                        <td className="py-3.5 px-4">
                          <span className={`inline-block font-black text-sm ${
                            audit.overallScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : audit.overallScore >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-red-400'
                          }`}>
                            {audit.overallScore}%
                          </span>
                        </td>

                        {/* Status */}
                        <td className="py-3.5 px-4">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            audit.overallScore >= 80
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20'
                              : audit.overallScore >= 60
                              ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200 dark:border-amber-500/20'
                              : 'bg-rose-50 text-rose-700 dark:bg-red-500/10 dark:text-red-400 border-rose-200 dark:border-red-500/20'
                          }`}>
                            {audit.status}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => onSelectAudit(audit)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                              title="View Full Report"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View</span>
                            </button>

                            <button
                              onClick={() => exportAuditToPdf(audit)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1b1e2b] transition-colors cursor-pointer"
                              title="Download PDF Report"
                            >
                              <FileDown className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => deleteAudit(audit.id)}
                              className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                              title="Delete from History"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
