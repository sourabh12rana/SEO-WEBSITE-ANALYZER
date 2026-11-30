import React from 'react';
import { 
  Layers, 
  Cpu, 
  Zap, 
  Smartphone, 
  FileDown, 
  Link as LinkIcon, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';

interface FeaturesPageProps {
  onStartAudit: () => void;
}

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ onStartAudit }) => {
  const featureBlocks = [
    {
      title: 'Complete On-Page SEO Analysis',
      desc: 'Verify title tags, meta descriptions, semantic heading hierarchies (H1 to H6), keyword density ratios, and SERP Google snippet simulation.',
      icon: <Layers className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />,
      bullets: ['Title & meta description character meters', 'H1-H6 structural tree graph', 'Keyword frequency distribution', 'Canonical URL duplicate index defense'],
    },
    {
      title: 'Technical Infrastructure & Crawler Audit',
      desc: 'Scan server status codes, robots.txt crawl rules, XML sitemaps, JSON-LD Schema.org structured data, and security headers.',
      icon: <Cpu className="w-6 h-6 text-purple-500 dark:text-purple-400" />,
      bullets: ['HTTP redirect chain detection', 'Robots.txt & XML sitemap availability', 'Schema markup validator', 'Gzip / Brotli compression check'],
    },
    {
      title: 'Core Web Vitals & Page Speed Profiler',
      desc: 'Measure performance with modern 2026 Core Web Vitals metrics including Largest Contentful Paint (LCP), FCP, Total Blocking Time (TBT), and CLS.',
      icon: <Zap className="w-6 h-6 text-amber-500 dark:text-amber-400" />,
      bullets: ['Sub-second latency calculation', 'Payload breakdown by JS, CSS, and Images', 'Render-blocking resource identification', 'Speed Index benchmarking'],
    },
    {
      title: 'Mobile Optimization & Responsive Layouts',
      desc: 'Ensure your website renders flawlessly across phones and tablets with proper viewport tags and tap target sizing.',
      icon: <Smartphone className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />,
      bullets: ['Viewport meta tag evaluation', 'Touch target spacing', 'Mobile SERP rendering preview', 'Responsive font legibility check'],
    },
    {
      title: 'Broken Links & Image Alt Inspector',
      desc: 'Identify internal and external broken hyperlinks, missing image alt attributes, and image asset payload optimization.',
      icon: <LinkIcon className="w-6 h-6 text-violet-500 dark:text-violet-400" />,
      bullets: ['Internal vs external link ratio', 'Images missing descriptive alt tags', 'Heavy uncompressed image flags', 'Anchor text semantic health'],
    },
    {
      title: 'Presentation-Ready PDF Reports',
      desc: 'Export high-resolution, multi-page branded PDF reports complete with score gauges, categorized tables, and developer code fixes.',
      icon: <FileDown className="w-6 h-6 text-rose-500 dark:text-rose-400" />,
      bullets: ['1-click client-ready PDF downloads', 'Full check tables with status pills', 'Categorized critical issues breakdown', 'Audited domain timestamp certificates'],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0b10] py-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 px-3 py-1 rounded-full">
            Feature Catalog
          </span>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mt-3 tracking-tight">
            Engineered for Maximum Search Visibility
          </h1>
          <p className="text-base text-slate-600 dark:text-gray-400 mt-3 leading-relaxed">
            Everything digital agencies, developers, and webmasters need to audit, debug, and skyrocket website rankings.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureBlocks.map((fb, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-[#1b1e2b] flex items-center justify-center mb-6 shadow-2xs border border-slate-200/80 dark:border-gray-800">
                  {fb.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {fb.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed mb-6">
                  {fb.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-gray-800">
                <ul className="space-y-2 text-xs text-slate-700 dark:text-gray-300">
                  {fb.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={onStartAudit}
            className="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Audit Your Website Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
