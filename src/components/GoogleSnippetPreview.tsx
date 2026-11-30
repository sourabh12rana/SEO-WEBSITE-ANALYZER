import React, { useState } from 'react';
import { Globe, Monitor, Smartphone, Check, AlertCircle } from 'lucide-react';

interface GoogleSnippetPreviewProps {
  url: string;
  domain: string;
  title: string;
  description: string;
}

export const GoogleSnippetPreview: React.FC<GoogleSnippetPreviewProps> = ({
  url,
  domain,
  title,
  description,
}) => {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  const displayTitle = title || `${domain} - Official Website`;
  const displayDesc = description || `Explore ${domain} for leading edge digital features, resources, and modern cloud solutions.`;

  const titleLength = displayTitle.length;
  const descLength = displayDesc.length;

  return (
    <div className="bg-white dark:bg-[#11131a] rounded-2xl border border-slate-200 dark:border-gray-800 p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-gray-800">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-400" />
            Google SERP Snippet Preview
          </h3>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
            How your page appears to users searching on Google
          </p>
        </div>

        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#1b1e2b] p-1 rounded-xl self-start sm:self-auto border border-transparent dark:border-gray-800">
          <button
            onClick={() => setDevice('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
              device === 'desktop'
                ? 'bg-white dark:bg-[#11131a] text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> Desktop
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
              device === 'mobile'
                ? 'bg-white dark:bg-[#11131a] text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> Mobile
          </button>
        </div>
      </div>

      {/* Snippet Sandbox */}
      <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-[#0a0b10] border border-slate-200/80 dark:border-gray-800">
        <div className={device === 'mobile' ? 'max-w-md mx-auto bg-white dark:bg-[#11131a] p-4 rounded-xl shadow-xs border border-slate-200 dark:border-gray-800' : ''}>
          
          {/* URL / Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-gray-300 mb-1">
            <div className="w-4 h-4 rounded-full bg-slate-200 dark:bg-[#1b1e2b] flex items-center justify-center text-[10px] font-bold text-slate-600 dark:text-gray-300">
              {domain.charAt(0).toUpperCase()}
            </div>
            <span className="font-semibold text-slate-800 dark:text-gray-200">{domain}</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500 dark:text-gray-400 truncate max-w-[200px]">{url}</span>
          </div>

          {/* Blue/Indigo Title Link */}
          <h4 className="text-[#1a0dab] dark:text-[#8ab4f8] hover:underline cursor-pointer font-medium text-lg leading-snug line-clamp-2">
            {displayTitle}
          </h4>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#4d5156] dark:text-[#bdc1c6] mt-1.5 leading-relaxed line-clamp-3">
            {displayDesc}
          </p>

        </div>
      </div>

      {/* Length meters */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-gray-800 text-xs">
        <div>
          <div className="flex justify-between font-medium mb-1">
            <span className="text-slate-600 dark:text-gray-400">Title Length:</span>
            <span className={titleLength >= 30 && titleLength <= 60 ? 'text-emerald-500 font-bold' : 'text-amber-500 font-bold'}>
              {titleLength} / 60 chars
            </span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-[#1b1e2b] h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full ${titleLength >= 30 && titleLength <= 60 ? 'bg-emerald-500' : 'bg-amber-500'}`}
              style={{ width: `${Math.min(100, (titleLength / 60) * 100)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between font-medium mb-1">
            <span className="text-slate-600 dark:text-gray-400">Description Length:</span>
            <span className={descLength >= 120 && descLength <= 160 ? 'text-emerald-500 font-bold' : 'text-amber-500 font-bold'}>
              {descLength} / 160 chars
            </span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-[#1b1e2b] h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full ${descLength >= 120 && descLength <= 160 ? 'bg-emerald-500' : 'bg-amber-500'}`}
              style={{ width: `${Math.min(100, (descLength / 160) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
