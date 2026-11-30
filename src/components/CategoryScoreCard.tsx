import React from 'react';
import { 
  FileText, 
  Settings, 
  Zap, 
  Smartphone, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle 
} from 'lucide-react';
import { IssueCategory } from '../types';

interface CategoryScoreCardProps {
  category: IssueCategory;
  title: string;
  score: number;
  iconName: 'file' | 'settings' | 'zap' | 'mobile' | 'shield';
  metricsSummary: string;
  onClick?: () => void;
  isActive?: boolean;
}

export const CategoryScoreCard: React.FC<CategoryScoreCardProps> = ({
  category,
  title,
  score,
  iconName,
  metricsSummary,
  onClick,
  isActive = false,
}) => {
  const getIcon = () => {
    switch (iconName) {
      case 'file':
        return <FileText className="w-5 h-5" />;
      case 'settings':
        return <Settings className="w-5 h-5" />;
      case 'zap':
        return <Zap className="w-5 h-5" />;
      case 'mobile':
        return <Smartphone className="w-5 h-5" />;
      case 'shield':
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  const getScoreTheme = (s: number) => {
    if (s >= 80) {
      return {
        barColor: 'bg-emerald-500',
        textColor: 'text-emerald-600 dark:text-emerald-400',
        badgeBg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20',
        statusIcon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />,
        label: 'Passed',
      };
    }
    if (s >= 60) {
      return {
        barColor: 'bg-amber-500',
        textColor: 'text-amber-600 dark:text-amber-400',
        badgeBg: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200 dark:border-amber-500/20',
        statusIcon: <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />,
        label: 'Moderate',
      };
    }
    return {
      barColor: 'bg-rose-500',
      textColor: 'text-rose-600 dark:text-red-400',
      badgeBg: 'bg-rose-50 text-rose-700 dark:bg-red-500/10 dark:text-red-400 border-rose-200 dark:border-red-500/20',
      statusIcon: <XCircle className="w-3.5 h-3.5 text-rose-500" />,
      label: 'Needs Work',
    };
  };

  const theme = getScoreTheme(score);

  return (
    <div
      id={`category-card-${category}`}
      onClick={onClick}
      className={`relative p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left bg-white dark:bg-[#11131a] shadow-sm hover:shadow-md ${
        isActive
          ? 'border-indigo-500 dark:border-indigo-500 ring-2 ring-indigo-500/20'
          : 'border-slate-200 dark:border-gray-800 hover:border-slate-300 dark:hover:border-gray-700'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-500/20">
            {getIcon()}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5 line-clamp-1">
              {metricsSummary}
            </p>
          </div>
        </div>

        {/* Score Number */}
        <div className="text-right">
          <span className={`text-2xl font-black ${theme.textColor}`}>
            {score}%
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="w-full bg-slate-100 dark:bg-[#1b1e2b] rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${theme.barColor}`}
            style={{ width: `${Math.min(100, Math.max(5, score))}%` }}
          />
        </div>
      </div>

      {/* Footer Pill & Action */}
      <div className="mt-3.5 flex items-center justify-between pt-2 border-t border-slate-100 dark:border-gray-800 text-xs">
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${theme.badgeBg}`}>
          {theme.statusIcon}
          {theme.label}
        </span>
        <span className="text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1 hover:underline">
          View Details <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
};
