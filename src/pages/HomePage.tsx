import React, { useState } from 'react';
import { 
  Search, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Smartphone, 
  Link as LinkIcon, 
  FileDown, 
  CheckCircle2, 
  Sparkles, 
  BarChart3, 
  Globe, 
  Cpu, 
  Layers, 
  Check, 
  HelpCircle,
  TrendingUp,
  Award
} from 'lucide-react';

interface HomePageProps {
  onStartAnalysis: (url: string) => void;
  onNavigate: (view: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStartAnalysis, onNavigate }) => {
  const [inputUrl, setInputUrl] = useState('');
  const [error, setError] = useState('');

  const quickPresets = [
    { label: 'Stripe.com', url: 'https://stripe.com', score: 94, tag: 'Fintech' },
    { label: 'MyBlog.dev', url: 'https://myblog.dev', score: 54, tag: 'Needs Work' },
    { label: 'Wikipedia.org', url: 'https://wikipedia.org', score: 91, tag: 'Knowledge' },
    { label: 'Tailwindcss.com', url: 'https://tailwindcss.com', score: 96, tag: 'Framework' },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) {
      setError('Please enter a website URL to audit.');
      return;
    }
    setError('');
    onStartAnalysis(inputUrl);
  };

  const featurePills = [
    { label: 'SEO Score', icon: <Award className="w-4 h-4 text-indigo-400" /> },
    { label: 'Technical Analysis', icon: <Cpu className="w-4 h-4 text-purple-400" /> },
    { label: 'Page Speed', icon: <Zap className="w-4 h-4 text-amber-400" /> },
    { label: 'Mobile Friendliness', icon: <Smartphone className="w-4 h-4 text-emerald-400" /> },
    { label: 'Broken Link Detection', icon: <LinkIcon className="w-4 h-4 text-violet-400" /> },
    { label: 'Downloadable PDF Report', icon: <FileDown className="w-4 h-4 text-rose-400" /> },
  ];

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Enter Target URL',
      desc: 'Type or paste any public webpage URL. Our bot initiates DNS, SSL handshake, and robots crawl validation.',
      icon: <Globe className="w-6 h-6 text-indigo-400" />,
    },
    {
      step: '02',
      title: 'Deep Crawl & DOM Parse',
      desc: 'Our engine inspects title tags, meta descriptions, H1-H6 hierarchy, image alt text, and internal link graph.',
      icon: <Layers className="w-6 h-6 text-purple-400" />,
    },
    {
      step: '03',
      title: 'Vitals & Scoring Algorithm',
      desc: 'We measure Core Web Vitals (FCP, LCP, TBT, CLS) and calculate a weighted 0-100 SEO health rating.',
      icon: <Zap className="w-6 h-6 text-amber-400" />,
    },
    {
      step: '04',
      title: 'Actionable Fixes & PDF',
      desc: 'Receive categorized critical issues, code solutions, and download a presentation-ready PDF report.',
      icon: <FileDown className="w-6 h-6 text-emerald-400" />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0b10] transition-colors">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-transparent blur-3xl -z-10 pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            Next-Gen SEO Audit & Technical Intelligence
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Analyze Your Website. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 dark:from-white dark:via-gray-100 dark:to-gray-400">
              Improve Your SEO.
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Get a complete SEO audit, technical analysis, performance score, and actionable recommendations for your website.
          </p>

          {/* URL Input Form */}
          <div className="mt-10 max-w-2xl mx-auto">
            <form onSubmit={handleFormSubmit} className="relative flex flex-col sm:flex-row gap-2.5 p-2 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#11131a] border-2 border-slate-200 dark:border-gray-800 shadow-2xl shadow-indigo-500/5 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 transition-all">
              <div className="relative flex-1 flex items-center pl-3">
                <Globe className="w-5 h-5 text-slate-400 dark:text-gray-500 shrink-0 ml-1" />
                <input
                  id="target-url-input"
                  type="text"
                  value={inputUrl}
                  onChange={e => {
                    setInputUrl(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="https://example.com"
                  className="w-full px-3 py-3.5 bg-transparent text-slate-900 dark:text-white text-base sm:text-lg placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-hidden font-medium"
                />
              </div>

              <button
                id="analyze-website-btn"
                type="submit"
                className="px-7 py-4 rounded-xl sm:rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/45 transition-all flex items-center justify-center gap-2 shrink-0 select-none group cursor-pointer"
              >
                <span>Analyze Website</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>

            {error && (
              <p className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-400 text-left pl-3">
                {error}
              </p>
            )}

            {/* Quick preset chips */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-gray-400">
              <span className="font-semibold">Quick Test Drive:</span>
              {quickPresets.map(preset => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => {
                    setInputUrl(preset.url);
                    onStartAnalysis(preset.url);
                  }}
                  className="px-3 py-1 rounded-full bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 hover:border-indigo-400 dark:hover:border-indigo-500 text-slate-700 dark:text-gray-300 font-medium transition-all shadow-2xs hover:shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{preset.label}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                    preset.score >= 80 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
                  }`}>
                    {preset.score}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Feature Highlights Pills */}
          <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-gray-800/80 max-w-4xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-gray-400 mb-4">
              Comprehensive Audit Signal Coverage
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {featurePills.map(f => (
                <div
                  key={f.label}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-2xs text-xs font-bold text-slate-800 dark:text-gray-200"
                >
                  {f.icon}
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 2. HOW IT WORKS SECTION */}
      <section className="py-16 bg-white dark:bg-[#0d0e15] border-y border-slate-200 dark:border-gray-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-500/20">
              Automated Pipeline
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-3">
              How SEO Analyzer Works
            </h2>
            <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
              From DNS resolution to full DOM AST analysis, our scanner computes 50+ SEO parameters in seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorksSteps.map((step) => (
              <div
                key={step.step}
                className="relative p-6 rounded-2xl bg-slate-50 dark:bg-[#11131a] border border-slate-200/80 dark:border-gray-800 shadow-xs hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-white dark:bg-[#1b1e2b] border border-slate-200 dark:border-gray-700 shadow-2xs group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <span className="text-2xl font-black text-slate-300 dark:text-gray-600">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. CORE AUDIT MODULES GRID */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-500/20">
            Full-Spectrum Audit
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-3">
            Every Aspect of Your Website Inspected
          </h2>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">
            Engineered for developers who need specific line-level code fixes and marketers targeting SERP rankings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-5 border border-indigo-200 dark:border-indigo-500/20">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              On-Page Content & Semantics
            </h3>
            <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed mb-4">
              Title tag & description length meters, H1-H6 heading hierarchy validation, image alt text inspection, word count analysis, and OpenGraph social preview tags.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-gray-300">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> SERP Google Snippet Preview</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Keyword Frequency & Density</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Canonical URL Verification</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-5 border border-purple-200 dark:border-purple-500/20">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Technical SEO & Infrastructure
            </h3>
            <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed mb-4">
              Robots.txt parser, XML sitemap validation, HTTP response code tracking, redirect chain detection, and JSON-LD schema structured data discovery.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-gray-300">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> SSL / HTTPS Encryption Check</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> HSTS, CSP & Security Headers</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Gzip/Brotli Compression Status</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5 border border-emerald-200 dark:border-emerald-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Core Web Vitals & Speed
            </h3>
            <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed mb-4">
              Real-world Core Web Vitals scoring including First Contentful Paint (FCP), Largest Contentful Paint (LCP), Total Blocking Time (TBT), and Cumulative Layout Shift (CLS).
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-gray-300">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Asset Weight & Payload Profiler</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Mobile Viewport Responsiveness</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Instant Multi-Page PDF Exports</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. CTA BANNER */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-r from-indigo-900 via-[#11131a] to-purple-950 border border-indigo-500/30 p-8 sm:p-12 text-white overflow-hidden shadow-2xl shadow-indigo-500/10">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Ready to optimize your website for Google search?
              </h2>
              <p className="text-sm sm:text-base text-gray-300 mt-2">
                Enter your website URL above to generate a comprehensive SEO audit report in under 10 seconds.
              </p>
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  document.getElementById('target-url-input')?.focus();
                }}
                className="mt-6 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Start Free Audit Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
