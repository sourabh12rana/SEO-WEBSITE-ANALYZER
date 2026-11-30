import React from 'react';
import { Search, ShieldCheck, Zap, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0a0b10] text-gray-400 border-t border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 cursor-pointer select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                <Search className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                SEO Analyzer
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Comprehensive website SEO audit, technical performance evaluation, Core Web Vitals scoring, and automated PDF reporting engine built for developers, webmasters, and digital marketers.
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> W3C Compliant
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Zap className="w-4 h-4 text-amber-400" /> Core Web Vitals 2026
              </span>
            </div>
          </div>

          {/* Col 2: SEO Features */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Audit Modules
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><button onClick={() => onNavigate('features')} className="hover:text-white transition-colors cursor-pointer">On-Page SEO Analysis</button></li>
              <li><button onClick={() => onNavigate('features')} className="hover:text-white transition-colors cursor-pointer">Technical SEO Checks</button></li>
              <li><button onClick={() => onNavigate('features')} className="hover:text-white transition-colors cursor-pointer">Page Speed & Vitals</button></li>
              <li><button onClick={() => onNavigate('features')} className="hover:text-white transition-colors cursor-pointer">Mobile Optimization</button></li>
              <li><button onClick={() => onNavigate('features')} className="hover:text-white transition-colors cursor-pointer">Broken Links Inspector</button></li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">Home Scanner</button></li>
              <li><button onClick={() => onNavigate('how-it-works')} className="hover:text-white transition-colors cursor-pointer">How It Works</button></li>
              <li><button onClick={() => onNavigate('history')} className="hover:text-white transition-colors cursor-pointer">Audit History</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">About Project</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">Contact & Support</button></li>
            </ul>
          </div>

          {/* Col 4: Capabilities */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Export & Reports
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Instant PDF Downloads</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Side-by-Side Comparison</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> SERP Google Snippet Preview</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> AI Code Fix Recommendations</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Real-time Crawler Feed</li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} SEO Audit & Website Analyser. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-300 cursor-pointer" onClick={() => onNavigate('about')}>Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer" onClick={() => onNavigate('about')}>Terms of Service</span>
            <span className="hover:text-gray-300 cursor-pointer" onClick={() => onNavigate('contact')}>API Status</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
