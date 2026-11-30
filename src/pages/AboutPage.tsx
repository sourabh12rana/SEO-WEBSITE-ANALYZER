import React from 'react';
import { Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0b10] py-16 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 px-3 py-1 rounded-full">
            About SEO Analyzer
          </span>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mt-3 tracking-tight">
            Democratizing Technical SEO Intelligence
          </h1>
          <p className="text-base text-slate-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
            A comprehensive, developer-first website audit suite created to help websites rank higher, load faster, and deliver superior user experiences.
          </p>
        </div>

        {/* Scoring Methodology Box */}
        <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm mb-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-500" />
            Proprietary Scoring Methodology
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 leading-relaxed mb-6">
            Unlike superficial scanners, our overall 0–100 SEO score is an objective, weighted aggregate of 5 core website dimensions:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-[#1b1e2b] border border-indigo-100 dark:border-gray-800">
              <div className="flex justify-between font-bold text-indigo-900 dark:text-indigo-300 mb-1">
                <span>1. On-Page SEO</span>
                <span>25% Weight</span>
              </div>
              <p className="text-slate-600 dark:text-gray-400">Title & meta tags, H1-H6 headings tree, word count, image alt attributes, and canonical tags.</p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50/60 dark:bg-[#1b1e2b] border border-purple-100 dark:border-gray-800">
              <div className="flex justify-between font-bold text-purple-900 dark:text-purple-300 mb-1">
                <span>2. Technical SEO</span>
                <span>25% Weight</span>
              </div>
              <p className="text-slate-600 dark:text-gray-400">HTTPS SSL encryption, robots.txt, XML sitemap, HTTP status codes, and Schema.org markup.</p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-[#1b1e2b] border border-emerald-100 dark:border-gray-800">
              <div className="flex justify-between font-bold text-emerald-900 dark:text-emerald-300 mb-1">
                <span>3. Page Speed & Vitals</span>
                <span>20% Weight</span>
              </div>
              <p className="text-slate-600 dark:text-gray-400">Core Web Vitals metrics including Largest Contentful Paint (LCP), FCP, Total Blocking Time, and CLS.</p>
            </div>

            <div className="p-4 rounded-2xl bg-violet-50/60 dark:bg-[#1b1e2b] border border-violet-100 dark:border-gray-800">
              <div className="flex justify-between font-bold text-violet-900 dark:text-violet-300 mb-1">
                <span>4. Mobile & Security</span>
                <span>30% Combined Weight</span>
              </div>
              <p className="text-slate-600 dark:text-gray-400">Mobile viewport configuration, touch target accessibility, HSTS, CSP, and security defense headers.</p>
            </div>
          </div>
        </div>

        {/* Score Thresholds */}
        <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm mb-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
            Score Threshold Ratings
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-center">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20">
              <span className="font-extrabold text-emerald-700 dark:text-emerald-400 text-lg block">80–100</span>
              <span className="font-bold text-emerald-800 dark:text-emerald-300">Excellent</span>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400/80 mt-0.5">Top-tier search readiness</p>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
              <span className="font-extrabold text-amber-700 dark:text-amber-400 text-lg block">60–79</span>
              <span className="font-bold text-amber-800 dark:text-amber-300">Good</span>
              <p className="text-[10px] text-amber-600 dark:text-amber-400/80 mt-0.5">Minor optimizations needed</p>
            </div>

            <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20">
              <span className="font-extrabold text-orange-700 dark:text-orange-400 text-lg block">40–59</span>
              <span className="font-bold text-orange-800 dark:text-orange-300">Needs Work</span>
              <p className="text-[10px] text-orange-600 dark:text-orange-400/80 mt-0.5">Notable ranking bottlenecks</p>
            </div>

            <div className="p-3 rounded-2xl bg-rose-50 dark:bg-red-500/10 border border-rose-200 dark:border-red-500/20">
              <span className="font-extrabold text-rose-700 dark:text-red-400 text-lg block">&lt; 40</span>
              <span className="font-bold text-rose-800 dark:text-red-300">Poor</span>
              <p className="text-[10px] text-rose-600 dark:text-red-400/80 mt-0.5">Critical technical issues</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
