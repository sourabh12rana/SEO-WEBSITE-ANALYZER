import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HowItWorksPageProps {
  onStartAudit: () => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onStartAudit }) => {
  const deepSteps = [
    {
      num: '01',
      title: 'Real-Time Crawler Dispatch',
      desc: 'Our engine establishes a TLS 1.3 encrypted handshake with your web server, checks DNS records, reads HTTP response codes, and verifies HTTPS redirects.',
    },
    {
      num: '02',
      title: 'DOM Parsing & Semantic Tree Extraction',
      desc: 'The complete HTML document is parsed into an Abstract Syntax Tree (AST) to evaluate <title>, <meta description>, OpenGraph tags, canonical links, and H1-H6 tags.',
    },
    {
      num: '03',
      title: 'Resource & Core Web Vitals Profiling',
      desc: 'Asset weights are segmented across HTML, CSS, JavaScript, and Images. Speed calculations evaluate First Contentful Paint, LCP, TBT, and CLS.',
    },
    {
      num: '04',
      title: 'Algorithmic 100-Point Scoring Model',
      desc: 'Scores are computed using weighted multipliers (On-Page 25%, Technical 25%, Speed 20%, Mobile 15%, Security 15%) to output an overall SEO health rating.',
    },
    {
      num: '05',
      title: 'AI Code Fixes & PDF Generation',
      desc: 'Actionable developer recommendations and Schema.org snippets are generated alongside instant downloadable PDF audit reports.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0b10] py-16 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 px-3 py-1 rounded-full">
            Under The Hood
          </span>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mt-3 tracking-tight">
            How The SEO Engine Analyzes Websites
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400 mt-2">
            A look into the 5-stage automated audit pipeline powering every report.
          </p>
        </div>

        {/* Timeline Steps */}
        <div className="space-y-6">
          {deepSteps.map(step => (
            <div
              key={step.num}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-sm flex items-start gap-6"
            >
              <div className="text-3xl sm:text-4xl font-black text-indigo-600 dark:text-indigo-400 shrink-0 font-mono">
                {step.num}
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button
            onClick={onStartAudit}
            className="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Scan Your URL Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
