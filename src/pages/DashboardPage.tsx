import React, { useState } from 'react';
import { 
  SEOAuditResult, 
  AuditIssue, 
  IssueItem,
  ScoreStatus 
} from '../types';
import { CircularScoreGauge } from '../components/CircularScoreGauge';
import { CategoryScoreCard } from '../components/CategoryScoreCard';
import { 
  CategoryScoreBarChart, 
  IssuesDistributionChart, 
  ResourceBreakdownChart 
} from '../components/Charts';
import { GoogleSnippetPreview } from '../components/GoogleSnippetPreview';
import { HeadingsTree } from '../components/HeadingsTree';
import { HowToImproveModal } from '../components/HowToImproveModal';
import { getImprovementForIssue } from '../utils/improvementGuide';
import { exportAuditToPdf } from '../utils/pdfGenerator';
import { 
  Globe, 
  RotateCcw, 
  FileDown, 
  Share2, 
  Check, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Layers, 
  Cpu, 
  Zap, 
  ExternalLink,
  Copy,
  Calendar,
  Wrench,
  TrendingUp,
  CheckSquare,
  Square,
  ArrowRight,
  ShieldCheck,
  Clock
} from 'lucide-react';

interface DashboardPageProps {
  audit: SEOAuditResult;
  onReAnalyze: (url: string) => void;
  onNavigate: (view: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  audit,
  onReAnalyze,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'onPage' | 'technical' | 'speed' | 'issues'>('overview');
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [issueFilter, setIssueFilter] = useState<'all' | 'critical' | 'important' | 'moderate' | 'passed' | 'resolved'>('all');
  
  // Interactive Improvement State
  const [selectedIssueForImprovement, setSelectedIssueForImprovement] = useState<IssueItem | null>(null);
  const [isImprovementModalOpen, setIsImprovementModalOpen] = useState(false);
  const [resolvedIssueIds, setResolvedIssueIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(`resolved_issues_${audit.id}`);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const handleOpenImprovementModal = (issue: IssueItem) => {
    setSelectedIssueForImprovement(issue);
    setIsImprovementModalOpen(true);
  };

  const handleCloseImprovementModal = () => {
    setIsImprovementModalOpen(false);
  };

  const handleToggleResolved = (issueId: string) => {
    setResolvedIssueIds(prev => {
      const next = new Set(prev);
      if (next.has(issueId)) {
        next.delete(issueId);
      } else {
        next.add(issueId);
      }
      try {
        localStorage.setItem(`resolved_issues_${audit.id}`, JSON.stringify(Array.from(next)));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Compute unpassed mistakes and simulated improved scores
  const unpassedIssues = audit.issues.filter(i => i.priority !== 'passed');
  const resolvedCount = unpassedIssues.filter(i => resolvedIssueIds.has(i.id)).length;
  
  const totalPotentialBoost = unpassedIssues.reduce((sum, issue) => {
    const details = getImprovementForIssue(issue, audit.domain, audit.url);
    return sum + (details.scoreBoostPoints || 6);
  }, 0);

  const currentBoostGained = unpassedIssues
    .filter(i => resolvedIssueIds.has(i.id))
    .reduce((sum, issue) => {
      const details = getImprovementForIssue(issue, audit.domain, audit.url);
      return sum + (details.scoreBoostPoints || 6);
    }, 0);

  const simulatedScore = Math.min(100, Math.round(audit.overallScore + (currentBoostGained * 0.7)));

  const handleDownloadPdf = () => {
    exportAuditToPdf(audit);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const handleCopyCode = (id: string, code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCodeId(id);
      setTimeout(() => setCopiedCodeId(null), 2500);
    }
  };

  const openImprovementForCheck = (id: string, title: string, explanation: string, recommendation: string, category: 'onPage' | 'technical' | 'performance' | 'mobile' | 'security') => {
    const existing = audit.issues.find(i => i.id === id || i.title.toLowerCase().includes(title.toLowerCase()));
    if (existing) {
      handleOpenImprovementModal(existing);
    } else {
      handleOpenImprovementModal({
        id,
        title,
        category,
        priority: 'important',
        explanation,
        impact: 'Affects user experience, crawler indexing, and overall SEO score.',
        recommendation,
      });
    }
  };

  const getStatusPill = (status: 'pass' | 'warning' | 'fail' | 'info') => {
    switch (status) {
      case 'pass':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Pass
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
            <AlertTriangle className="w-3 h-3 text-amber-500" /> Warning
          </span>
        );
      case 'fail':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 dark:bg-red-500/10 dark:text-red-400 border border-rose-200 dark:border-red-500/20">
            <XCircle className="w-3 h-3 text-rose-500" /> Fail
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 dark:bg-[#1b1e2b] dark:text-gray-300 border border-slate-200 dark:border-gray-700">
            Info
          </span>
        );
    }
  };

  const filteredIssues = audit.issues.filter(issue => {
    if (issueFilter === 'all') return true;
    if (issueFilter === 'resolved') return resolvedIssueIds.has(issue.id);
    return issue.priority === issueFilter;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0b10] pb-20 transition-colors">
      
      {/* 1. TOP AUDIT BANNER */}
      <div className="bg-white dark:bg-[#11131a] border-b border-slate-200 dark:border-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Website Info */}
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-gray-400 mb-1.5">
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-indigo-500" /> Audited Domain
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-gray-500" /> {new Date(audit.analyzedAt).toLocaleString()}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {audit.domain}
                </h1>
                <a
                  href={audit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-[#1b1e2b]"
                  title="Visit Website"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs text-slate-500 dark:text-gray-400 mt-1 font-mono truncate max-w-md">
                {audit.url}
              </p>
            </div>

            {/* Top Action Toolbar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                id="dashboard-reanalyze-btn"
                onClick={() => onReAnalyze(audit.url)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-[#1b1e2b] text-slate-700 dark:text-gray-200 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-slate-500 dark:text-gray-400" /> Re-Analyze
              </button>

              <button
                id="dashboard-share-btn"
                onClick={handleShare}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-[#1b1e2b] text-slate-700 dark:text-gray-200 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
              >
                {copiedShare ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4 text-slate-500 dark:text-gray-400" />}
                {copiedShare ? 'Link Copied!' : 'Share'}
              </button>

              <button
                id="dashboard-pdf-btn"
                onClick={handleDownloadPdf}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm shadow-indigo-500/25 transition-all cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Download PDF Report</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mt-6 pt-5 border-t border-slate-100 dark:border-gray-800 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
              <span className="text-slate-500 dark:text-gray-400 font-medium block">Load Time</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">{audit.summary.loadTimeMs} ms</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
              <span className="text-slate-500 dark:text-gray-400 font-medium block">HTML Payload</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">{audit.summary.pageSizeKb} KB</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
              <span className="text-slate-500 dark:text-gray-400 font-medium block">Word Count</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">{audit.summary.wordCount} words</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
              <span className="text-slate-500 dark:text-gray-400 font-medium block">Total Links</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">{audit.summary.totalLinks} links</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-100 dark:border-gray-800">
              <span className="text-slate-500 dark:text-gray-400 font-medium block">Total Images</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">{audit.summary.totalImages} images</span>
            </div>
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/40">
              <span className="text-rose-600 dark:text-rose-400 font-medium block">Critical Issues</span>
              <span className="text-sm font-bold text-rose-700 dark:text-rose-300 mt-0.5 block">{audit.summary.criticalCount} detected</span>
            </div>
          </div>

        </div>
      </div>

      {/* 2. SUB-NAVIGATION TABS */}
      <div className="sticky top-16 z-40 bg-white/95 dark:bg-[#0a0b10]/95 backdrop-blur-sm border-b border-slate-200 dark:border-gray-800 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-2.5 no-scrollbar">
            {[
              { id: 'overview', label: 'Overview Dashboard', icon: <Layers className="w-4 h-4" /> },
              { id: 'onPage', label: 'On-Page SEO', icon: <Globe className="w-4 h-4" /> },
              { id: 'technical', label: 'Technical SEO', icon: <Cpu className="w-4 h-4" /> },
              { id: 'speed', label: 'Page Speed & Vitals', icon: <Zap className="w-4 h-4" /> },
              { 
                id: 'issues', 
                label: `Mistakes & How to Improve (${unpassedIssues.length})`, 
                badge: resolvedCount > 0 ? `${resolvedCount} resolved` : undefined,
                icon: <Wrench className="w-4 h-4 text-amber-500" /> 
              },
            ].map(tab => (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-xs shadow-indigo-500/25'
                    : 'text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-[#1b1e2b]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                    activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. MAIN DASHBOARD CONTENT AREA */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Top Score Banner: Gauge + Category Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Circular Overall Score Card */}
              <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-sm flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-400 mb-4">
                  Overall SEO Score
                </span>
                <CircularScoreGauge
                  score={audit.overallScore}
                  status={audit.status}
                  size={190}
                />
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-5 max-w-xs leading-relaxed">
                  Calculated from 50+ weighted algorithmic on-page, technical, performance, mobile, and security signals.
                </p>
              </div>

              {/* 5 Category Score Cards */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CategoryScoreCard
                  category="onPage"
                  title="On-Page SEO"
                  score={audit.categoryScores.onPage}
                  iconName="file"
                  metricsSummary={`Title, Meta Description, Headings (${audit.onPageDetails.headings.h1Count} H1), ${audit.onPageDetails.images.missingAlt} Alt missing`}
                  onClick={() => setActiveTab('onPage')}
                />

                <CategoryScoreCard
                  category="technical"
                  title="Technical SEO"
                  score={audit.categoryScores.technical}
                  iconName="settings"
                  metricsSummary={`HTTPS ${audit.technicalDetails.https.enabled ? 'Secure' : 'Insecure'}, robots.txt, sitemap.xml, Schema`}
                  onClick={() => setActiveTab('technical')}
                />

                <CategoryScoreCard
                  category="performance"
                  title="Speed & Vitals"
                  score={audit.categoryScores.performance}
                  iconName="zap"
                  metricsSummary={`LCP: ${audit.performanceDetails.lcp.formatted}, FCP: ${audit.performanceDetails.fcp.formatted}, ${audit.performanceDetails.resources.totalKb} KB payload`}
                  onClick={() => setActiveTab('speed')}
                />

                <CategoryScoreCard
                  category="mobile"
                  title="Mobile Optimization"
                  score={audit.categoryScores.mobile}
                  iconName="mobile"
                  metricsSummary={`Viewport configured, touch targets, mobile responsiveness`}
                  onClick={() => setActiveTab('technical')}
                />

                <div className="sm:col-span-2">
                  <CategoryScoreCard
                    category="security"
                    title="Security & Headers"
                    score={audit.categoryScores.security}
                    iconName="shield"
                    metricsSummary={`SSL Certificate, Strict HSTS, CSP, X-Frame-Options clickjack defense`}
                    onClick={() => setActiveTab('technical')}
                  />
                </div>
              </div>
            </div>

            {/* Visual Analytics Charts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <CategoryScoreBarChart audit={audit} />
              <IssuesDistributionChart audit={audit} />
              <ResourceBreakdownChart audit={audit} />
            </div>

            {/* SERP Google Snippet Preview on Overview */}
            <GoogleSnippetPreview
              url={audit.url}
              domain={audit.domain}
              title={audit.onPageDetails.title.text}
              description={audit.onPageDetails.metaDescription.text}
            />

            {/* Website Mistakes & Improvement Progress Tracker Widget */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/20 rounded-3xl p-6 sm:p-7 text-white shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Interactive Mistakes & Improvement Tracker</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                    {unpassedIssues.length} Website Mistakes Identified
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    Review each mistake, explore how to fix it on WordPress, Shopify, or Next.js, and track your simulated score improvement in real-time.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
                  {/* Score Simulation Card */}
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center gap-4">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">Current Score</span>
                      <span className="text-2xl font-black text-white">{audit.overallScore}</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-indigo-400 shrink-0" />
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold text-emerald-400 block uppercase tracking-wider">With All Fixes</span>
                      <span className="text-2xl font-black text-emerald-400">
                        {Math.min(100, audit.overallScore + totalPotentialBoost)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('issues')}
                    className="px-5 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                  >
                    <Wrench className="w-4 h-4" />
                    <span>Explore All Mistakes & Fixes</span>
                  </button>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-300">Resolved Checklist:</span>
                  <span className="text-indigo-300 font-semibold">{resolvedCount} of {unpassedIssues.length} mistakes marked fixed</span>
                  {resolvedCount > 0 && (
                    <span className="text-emerald-400 font-bold bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      +{currentBoostGained} pts gained!
                    </span>
                  )}
                </div>
                <div className="w-full sm:w-64 h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500 rounded-full"
                    style={{ width: `${Math.round((resolvedCount / (unpassedIssues.length || 1)) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Top Critical Action Items */}
            <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-rose-500" />
                    Priority Action Items (What Went Wrong & How to Fix)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                    Resolve these mistakes first to produce the highest impact on your search rankings
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('issues')}
                  className="text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer"
                >
                  View All ({audit.issues.length}) Mistakes →
                </button>
              </div>

              <div className="space-y-4">
                {audit.issues.filter(i => i.priority === 'critical' || i.priority === 'important').slice(0, 3).map(issue => {
                  const details = getImprovementForIssue(issue, audit.domain, audit.url);
                  const isResolved = resolvedIssueIds.has(issue.id);

                  return (
                    <div
                      key={issue.id}
                      className={`p-5 rounded-2xl border transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${
                        isResolved
                          ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200/80 dark:border-emerald-800/40'
                          : 'bg-slate-50 dark:bg-[#1b1e2b] border-slate-200/80 dark:border-gray-800'
                      }`}
                    >
                      <div className="space-y-2 max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                            issue.priority === 'critical'
                              ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                          }`}>
                            {issue.priority}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-400 dark:text-gray-500 uppercase tracking-wider">
                            {issue.category}
                          </span>
                          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-200/50 dark:border-emerald-500/20">
                            +{details.scoreBoostPoints} pts boost
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {details.timeEstimate}
                          </span>
                          {isResolved && (
                            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                              Fixed ✓
                            </span>
                          )}
                        </div>

                        <h4 className="font-bold text-base text-slate-900 dark:text-white">
                          {issue.title}
                        </h4>

                        <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                          <strong className="text-slate-900 dark:text-white">Mistake: </strong>
                          {details.mistakeSummary}
                        </p>

                        <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                          <strong>Fix Summary: </strong>{issue.recommendation}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <button
                          onClick={() => handleToggleResolved(issue.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border ${
                            isResolved
                              ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                              : 'bg-white dark:bg-[#11131a] text-slate-700 dark:text-gray-200 border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-[#1b1e2b]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isResolved ? 'Resolved ✓' : 'Mark as Fixed'}</span>
                        </button>

                        <button
                          onClick={() => handleOpenImprovementModal(issue)}
                          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                        >
                          <Wrench className="w-3.5 h-3.5 text-indigo-200" />
                          <span>How to Improve This Issue →</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: ON-PAGE SEO ANALYSIS */}
        {activeTab === 'onPage' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            
            {/* Header Description */}
            <div className="bg-white dark:bg-[#11131a] p-6 rounded-3xl border border-slate-200 dark:border-gray-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  On-Page SEO & Content Audit
                </h2>
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
                  Evaluates document title, meta tags, semantic headings, image alt text, and keyword density.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 dark:text-gray-400">On-Page Score:</span>
                <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                  {audit.categoryScores.onPage}%
                </span>
              </div>
            </div>

            {/* Google SERP Preview & Headings Tree */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GoogleSnippetPreview
                url={audit.url}
                domain={audit.domain}
                title={audit.onPageDetails.title.text}
                description={audit.onPageDetails.metaDescription.text}
              />
              <HeadingsTree headings={audit.onPageDetails.headings} />
            </div>

            {/* Detailed Table of Checks */}
            <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 dark:border-gray-800">
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  On-Page SEO Diagnostic Table
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-[#1b1e2b] border-b border-slate-200 dark:border-gray-800 text-slate-700 dark:text-gray-300 uppercase font-bold">
                    <tr>
                      <th className="py-3.5 px-4">SEO Check</th>
                      <th className="py-3.5 px-4">Result</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Recommendation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-gray-800 text-slate-700 dark:text-gray-300">
                    {/* Title */}
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Page Title</td>
                      <td className="py-3.5 px-4 max-w-xs truncate">{audit.onPageDetails.title.text} ({audit.onPageDetails.title.length} chars)</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.onPageDetails.title.status)}</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.title.recommendation}</td>
                    </tr>
                    {/* Meta Desc */}
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Meta Description</td>
                      <td className="py-3.5 px-4 max-w-xs truncate">{audit.onPageDetails.metaDescription.text || 'Missing'} ({audit.onPageDetails.metaDescription.length} chars)</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.onPageDetails.metaDescription.status)}</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.metaDescription.recommendation}</td>
                    </tr>
                    {/* Headings */}
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Heading Structure</td>
                      <td className="py-3.5 px-4">H1: {audit.onPageDetails.headings.h1Count} | H2: {audit.onPageDetails.headings.h2Count} | H3: {audit.onPageDetails.headings.h3Count}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.onPageDetails.headings.status)}</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.headings.recommendation}</td>
                    </tr>
                    {/* Images Alt */}
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Image Alt Attributes</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.images.withAlt} of {audit.onPageDetails.images.total} images have alt tags</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.onPageDetails.images.status)}</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.images.recommendation}</td>
                    </tr>
                    {/* Content Word Count */}
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Content Word Count</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.content.wordCount} words (~{audit.onPageDetails.content.readingTimeMin} min read)</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.onPageDetails.content.status)}</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.content.recommendation}</td>
                    </tr>
                    {/* Canonical URL */}
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Canonical URL Tag</td>
                      <td className="py-3.5 px-4 max-w-xs truncate">{audit.onPageDetails.canonicalUrl.url || 'None'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.onPageDetails.canonicalUrl.status)}</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.canonicalUrl.recommendation}</td>
                    </tr>
                    {/* Links */}
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Link Profile</td>
                      <td className="py-3.5 px-4">Internal: {audit.onPageDetails.links.internal} | External: {audit.onPageDetails.links.external}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.onPageDetails.links.status)}</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.links.recommendation}</td>
                    </tr>
                    {/* OpenGraph */}
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Open Graph Social Tags</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.openGraph.hasOgTitle ? 'og:title, og:desc active' : 'Missing'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.onPageDetails.openGraph.status)}</td>
                      <td className="py-3.5 px-4">{audit.onPageDetails.openGraph.recommendation}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Keyword Density Breakdown */}
            <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 p-6 shadow-sm">
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4">
                Top Keyword Density & Frequency
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {audit.onPageDetails.content.keywords.map(kw => (
                  <div key={kw.keyword} className="p-3 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/80 dark:border-gray-800">
                    <div className="text-xs font-bold text-slate-900 dark:text-white capitalize">
                      {kw.keyword}
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-slate-500 dark:text-gray-400 mt-1">
                      <span>Occurrences: {kw.count}</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{kw.density}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: TECHNICAL SEO */}
        {activeTab === 'technical' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-[#11131a] p-6 rounded-3xl border border-slate-200 dark:border-gray-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Technical SEO & Infrastructure Audit
                </h2>
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
                  Analyzes HTTPS encryption, robots.txt, XML sitemap, mobile responsiveness, and security headers.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 dark:text-gray-400">Technical Score:</span>
                <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                  {audit.categoryScores.technical}%
                </span>
              </div>
            </div>

            {/* Technical Checks Table */}
            <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-[#1b1e2b] border-b border-slate-200 dark:border-gray-800 text-slate-700 dark:text-gray-300 uppercase font-bold">
                    <tr>
                      <th className="py-3.5 px-4">Technical Check</th>
                      <th className="py-3.5 px-4">Result</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Recommendation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-gray-800 text-slate-700 dark:text-gray-300">
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">HTTPS / SSL Encryption</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.https.enabled ? 'Enabled (TLS Valid)' : 'Insecure HTTP'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.technicalDetails.https.status)}</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.https.recommendation}</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">HTTP Status Code</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.httpStatusCode.message}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.technicalDetails.httpStatusCode.status)}</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.httpStatusCode.recommendation}</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">robots.txt File</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.robotsTxt.exists ? 'Found & Accessible' : 'Missing'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.technicalDetails.robotsTxt.status)}</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.robotsTxt.recommendation}</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">XML Sitemap</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.sitemapXml.exists ? 'Found (/sitemap.xml)' : 'Not Located'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.technicalDetails.sitemapXml.status)}</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.sitemapXml.recommendation}</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Mobile Viewport Tag</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.viewport.configured ? 'Configured (device-width)' : 'Missing'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.technicalDetails.viewport.status)}</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.viewport.recommendation}</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Structured Data (JSON-LD)</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.schemaOrg.hasSchema ? audit.technicalDetails.schemaOrg.typesFound.join(', ') : 'No schema found'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.technicalDetails.schemaOrg.status)}</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.schemaOrg.recommendation}</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Asset Compression</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.compression.enabled ? `Enabled (${audit.technicalDetails.compression.type})` : 'Disabled'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.technicalDetails.compression.status)}</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.compression.recommendation}</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-[#1b1e2b]/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">Security Headers</td>
                      <td className="py-3.5 px-4">HSTS: {audit.technicalDetails.securityHeaders.hsts ? 'Yes' : 'No'} | CSP: {audit.technicalDetails.securityHeaders.csp ? 'Yes' : 'No'}</td>
                      <td className="py-3.5 px-4">{getStatusPill(audit.technicalDetails.securityHeaders.status)}</td>
                      <td className="py-3.5 px-4">{audit.technicalDetails.securityHeaders.recommendation}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: PAGE SPEED & CORE WEB VITALS */}
        {activeTab === 'speed' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-[#11131a] p-6 rounded-3xl border border-slate-200 dark:border-gray-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Page Speed & Core Web Vitals (2026 Standards)
                </h2>
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
                  Google user-experience performance benchmarks directly affecting mobile search rank.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 dark:text-gray-400">Performance Score:</span>
                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                  {audit.performanceDetails.score}/100
                </span>
              </div>
            </div>

            {/* Core Web Vitals 4-Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* FCP */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-xs">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">First Contentful Paint</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    audit.performanceDetails.fcp.rating === 'good' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-500/20' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-500/20'
                  }`}>
                    {audit.performanceDetails.fcp.rating}
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">
                  {audit.performanceDetails.fcp.formatted}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-gray-400 mt-1">
                  Target: &lt; 1.8s
                </p>
                {audit.performanceDetails.fcp.rating !== 'good' && (
                  <button
                    onClick={() => openImprovementForCheck('slow-fcp', 'First Contentful Paint (FCP) Optimization', `FCP is ${audit.performanceDetails.fcp.formatted}. Initial DOM paint is delayed.`, 'Eliminate render-blocking CSS, preconnect origins, and enable Brotli/Gzip.', 'performance')}
                    className="mt-2 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Wrench className="w-3 h-3" /> How to Improve FCP
                  </button>
                )}
              </div>

              {/* LCP */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-xs">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">Largest Contentful Paint</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    audit.performanceDetails.lcp.rating === 'good' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-500/20' : 'bg-rose-100 text-rose-700 dark:bg-red-500/10 dark:text-red-400 border border-red-500/20'
                  }`}>
                    {audit.performanceDetails.lcp.rating}
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">
                  {audit.performanceDetails.lcp.formatted}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-gray-400 mt-1">
                  Target: &lt; 2.5s
                </p>
                {audit.performanceDetails.lcp.rating !== 'good' && (
                  <button
                    onClick={() => openImprovementForCheck('slow-lcp', 'Largest Contentful Paint (LCP) Optimization', `LCP is ${audit.performanceDetails.lcp.formatted}, exceeding 2.5s.`, 'Preload hero banner images, convert to WebP/AVIF, and cache static assets.', 'performance')}
                    className="mt-2 text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Wrench className="w-3 h-3" /> How to Improve LCP
                  </button>
                )}
              </div>

              {/* TBT */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-xs">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">Total Blocking Time</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    audit.performanceDetails.tbt.rating === 'good' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-500/20' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-500/20'
                  }`}>
                    {audit.performanceDetails.tbt.rating}
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">
                  {audit.performanceDetails.tbt.formatted}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-gray-400 mt-1">
                  Target: &lt; 200ms
                </p>
                {audit.performanceDetails.tbt.rating !== 'good' && (
                  <button
                    onClick={() => openImprovementForCheck('slow-tbt', 'Total Blocking Time (TBT) Optimization', `TBT is ${audit.performanceDetails.tbt.formatted}, indicating main-thread freezing.`, 'Split JS bundles, defer non-critical analytics, and offload CPU parsing.', 'performance')}
                    className="mt-2 text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Wrench className="w-3 h-3" /> How to Improve TBT
                  </button>
                )}
              </div>

              {/* CLS */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#11131a] border border-slate-200 dark:border-gray-800 shadow-xs">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">Cumulative Layout Shift</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    audit.performanceDetails.cls.rating === 'good' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-500/20' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-500/20'
                  }`}>
                    {audit.performanceDetails.cls.rating}
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">
                  {audit.performanceDetails.cls.formatted}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-gray-400 mt-1">
                  Target: &lt; 0.1
                </p>
                {audit.performanceDetails.cls.rating !== 'good' && (
                  <button
                    onClick={() => openImprovementForCheck('slow-cls', 'Cumulative Layout Shift (CLS) Optimization', `CLS is ${audit.performanceDetails.cls.formatted}, indicating unexpected content jumping.`, 'Set explicit width & height attributes on all images, iframes, and reserve banner containers.', 'performance')}
                    className="mt-2 text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Wrench className="w-3 h-3" /> How to Improve CLS
                  </button>
                )}
              </div>

            </div>

            {/* Core Web Vitals Micro Deep-Dive Encyclopedia */}
            <div className="bg-white dark:bg-[#11131a] rounded-3xl border border-slate-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-gray-800">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-200 dark:border-indigo-500/20">
                    Core Web Vitals Knowledge Base
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">
                    Micro-Level Signal Breakdown & Why It Matters (The "So What")
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
                    Every metric explained in detail with Google 2026 ranking benchmarks, trigger bottlenecks, and exact code remedies.
                  </p>
                </div>
                
                <button
                  onClick={handleDownloadPdf}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm shadow-indigo-500/25 transition-all self-start sm:self-auto cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download Master PDF Guide</span>
                </button>
              </div>

              {/* Metric 1: LCP */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/80 dark:border-gray-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-black text-xs flex items-center justify-center">
                      LCP
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                        Largest Contentful Paint (LCP)
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-gray-400">
                        Measures perceived load speed of main content
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 dark:text-gray-400">Audited Result:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{audit.performanceDetails.lcp.formatted}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      audit.performanceDetails.lcp.rating === 'good' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-red-500/10 dark:text-red-400'
                    }`}>
                      {audit.performanceDetails.lcp.rating.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="space-y-1.5 bg-white dark:bg-[#11131a] p-3.5 rounded-xl border border-slate-200/80 dark:border-gray-800">
                    <span className="font-bold text-slate-900 dark:text-white block">What is LCP & What It Does:</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px] leading-relaxed">
                      LCP measures when the largest content element in the visible viewport (hero image, video poster, or large heading block) finishes rendering on the user's screen.
                    </p>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 block pt-1">Why It Matters (The "So What"):</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px] leading-relaxed">
                      It is an official Google Core Web Vital ranking factor. High LCP causes user drop-off; research shows 53% of mobile visits bounce if key content takes &gt;3s to appear.
                    </p>
                  </div>

                  <div className="space-y-1.5 bg-white dark:bg-[#11131a] p-3.5 rounded-xl border border-slate-200/80 dark:border-gray-800">
                    <span className="font-bold text-slate-900 dark:text-white block">Google 2026 Benchmarks:</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px]">
                      • <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Good:</span> ≤ 2.5 seconds<br />
                      • <span className="text-amber-600 dark:text-amber-400 font-semibold">Needs Work:</span> 2.5s – 4.0s<br />
                      • <span className="text-rose-600 dark:text-red-400 font-semibold">Poor:</span> &gt; 4.0 seconds
                    </p>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 block pt-1">Actionable Code Remedy:</span>
                    <code className="text-[10px] font-mono block bg-slate-100 dark:bg-[#0a0b10] p-1.5 rounded text-slate-800 dark:text-gray-200 truncate">
                      {'<link rel="preload" fetchpriority="high" as="image" href="/hero.webp">'}
                    </code>
                  </div>
                </div>
              </div>

              {/* Metric 2: FCP */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/80 dark:border-gray-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-black text-xs flex items-center justify-center">
                      FCP
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                        First Contentful Paint (FCP)
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-gray-400">
                        Measures when initial DOM pixel is drawn
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 dark:text-gray-400">Audited Result:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{audit.performanceDetails.fcp.formatted}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                      {audit.performanceDetails.fcp.rating.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="space-y-1.5 bg-white dark:bg-[#11131a] p-3.5 rounded-xl border border-slate-200/80 dark:border-gray-800">
                    <span className="font-bold text-slate-900 dark:text-white block">What is FCP & Why It Matters:</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px] leading-relaxed">
                      FCP marks the exact moment the browser renders the first text, image, SVG, or non-white canvas element. It provides instant psychological feedback that the server is alive.
                    </p>
                  </div>
                  <div className="space-y-1.5 bg-white dark:bg-[#11131a] p-3.5 rounded-xl border border-slate-200/80 dark:border-gray-800">
                    <span className="font-bold text-slate-900 dark:text-white block">Remediation:</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px] leading-relaxed">
                      Eliminate render-blocking CSS in <code className="text-[10px] bg-slate-100 dark:bg-[#0a0b10] px-1 rounded">&lt;head&gt;</code>, enable HTTP/3 or Brotli compression, and preconnect to third-party domains.
                    </p>
                  </div>
                </div>
              </div>

              {/* Metric 3: TBT */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/80 dark:border-gray-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-black text-xs flex items-center justify-center">
                      TBT
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                        Total Blocking Time (TBT) / Main Thread Responsiveness
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-gray-400">
                        Measures main-thread freeze time before full interactivity
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 dark:text-gray-400">Audited Result:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{audit.performanceDetails.tbt.formatted}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                      {audit.performanceDetails.tbt.rating.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="space-y-1.5 bg-white dark:bg-[#11131a] p-3.5 rounded-xl border border-slate-200/80 dark:border-gray-800">
                    <span className="font-bold text-slate-900 dark:text-white block">What is TBT & Why It Matters:</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px] leading-relaxed">
                      TBT sums the time between FCP and TTI where JavaScript execution tasks exceeded 50ms. High TBT causes laggy button clicks, frozen scrolling, and high Interaction to Next Paint (INP) penalties.
                    </p>
                  </div>
                  <div className="space-y-1.5 bg-white dark:bg-[#11131a] p-3.5 rounded-xl border border-slate-200/80 dark:border-gray-800">
                    <span className="font-bold text-slate-900 dark:text-white block">Remediation:</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px] leading-relaxed">
                      Split large JavaScript bundles, defer non-critical analytics and tracking pixels, and offload CPU-intensive parsing to Web Workers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Metric 4: CLS */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/80 dark:border-gray-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-black text-xs flex items-center justify-center">
                      CLS
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                        Cumulative Layout Shift (CLS) — Visual Stability
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-gray-400">
                        Measures unexpected visual jumping of elements during page life
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 dark:text-gray-400">Audited Result:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{audit.performanceDetails.cls.formatted}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                      {audit.performanceDetails.cls.rating.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="space-y-1.5 bg-white dark:bg-[#11131a] p-3.5 rounded-xl border border-slate-200/80 dark:border-gray-800">
                    <span className="font-bold text-slate-900 dark:text-white block">What is CLS & Why It Matters:</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px] leading-relaxed">
                      CLS scores unexpected layout shifts. High CLS frustrates users by causing mis-clicks (e.g. attempting to tap 'Cancel' while an unsized banner suddenly shifts 'Confirm' beneath the thumb).
                    </p>
                  </div>
                  <div className="space-y-1.5 bg-white dark:bg-[#11131a] p-3.5 rounded-xl border border-slate-200/80 dark:border-gray-800">
                    <span className="font-bold text-slate-900 dark:text-white block">Remediation:</span>
                    <p className="text-slate-600 dark:text-gray-300 text-[11px] leading-relaxed">
                      Always specify explicit <code className="text-[10px] bg-slate-100 dark:bg-[#0a0b10] px-1 rounded">width</code> and <code className="text-[10px] bg-slate-100 dark:bg-[#0a0b10] px-1 rounded">height</code> on all images/iframes, reserve static ad container sizes, and use <code className="text-[10px] bg-slate-100 dark:bg-[#0a0b10] px-1 rounded">font-display: swap</code>.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Resource Payloads Chart */}
            <ResourceBreakdownChart audit={audit} />

          </div>
        )}

        {/* TAB 5: MISTAKES & HOW TO IMPROVE GUIDE */}
        {activeTab === 'issues' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Header & Filter Toolbar */}
            <div className="bg-white dark:bg-[#11131a] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-gray-800 shadow-sm space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold border border-amber-200/60 dark:border-amber-500/20">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Mistakes Diagnostic & Remediation Handbook</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    Website Mistakes Detected & How to Improve
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 max-w-2xl">
                    Every error detected on <strong className="text-slate-700 dark:text-gray-200">{audit.domain}</strong>, explained in plain English with what the mistake is, why Google penalizes it, and how to improve it on your platform.
                  </p>
                </div>

                {/* Score & Progress Tracker */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1b1e2b] border border-slate-200/80 dark:border-gray-800 flex items-center gap-5 shrink-0">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Score Tracker</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-lg font-black text-slate-900 dark:text-white">{simulatedScore}</span>
                      <span className="text-xs text-slate-400">/ 100</span>
                      {currentBoostGained > 0 && (
                        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 ml-1">
                          (+{currentBoostGained} pts)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-8 w-px bg-slate-200 dark:bg-gray-800" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Resolved</span>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {resolvedCount} / {unpassedIssues.length} fixed
                    </div>
                  </div>
                </div>
              </div>

              {/* Priority Filters */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-gray-800">
                {[
                  { id: 'all', label: `All Checks (${audit.issues.length})` },
                  { id: 'critical', label: `🔴 Critical (${audit.issues.filter(i => i.priority === 'critical').length})` },
                  { id: 'important', label: `🟠 Important (${audit.issues.filter(i => i.priority === 'important').length})` },
                  { id: 'moderate', label: `🟡 Moderate (${audit.issues.filter(i => i.priority === 'moderate').length})` },
                  { id: 'passed', label: `🟢 Passed (${audit.issues.filter(i => i.priority === 'passed').length})` },
                  { id: 'resolved', label: `✓ Resolved Checklist (${resolvedCount})` },
                ].map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => setIssueFilter(filter.id as any)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      issueFilter === filter.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-[#1b1e2b] text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mistakes & Issues Cards List */}
            <div className="space-y-4">
              {filteredIssues.map(issue => {
                const details = getImprovementForIssue(issue, audit.domain, audit.url);
                const isResolved = resolvedIssueIds.has(issue.id);

                return (
                  <div
                    key={issue.id}
                    className={`bg-white dark:bg-[#11131a] rounded-3xl border p-6 shadow-sm hover:shadow-md transition-all ${
                      isResolved
                        ? 'border-emerald-300 dark:border-emerald-800/60 bg-emerald-50/20'
                        : 'border-slate-200 dark:border-gray-800'
                    }`}
                  >
                    {/* Top Row: Category, Priority, Score Boost, Time */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          issue.priority === 'critical'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                            : issue.priority === 'important'
                            ? 'bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300'
                            : issue.priority === 'moderate'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        }`}>
                          {issue.priority}
                        </span>

                        <span className="text-xs font-semibold text-slate-400 dark:text-gray-500 uppercase tracking-wider">
                          {issue.category}
                        </span>

                        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-500/20 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          +{details.scoreBoostPoints} pts boost
                        </span>

                        <span className="text-[11px] text-slate-500 dark:text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          Fix time: ~{details.timeEstimate}
                        </span>
                      </div>

                      {isResolved && (
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Resolved on Checklist
                        </span>
                      )}
                    </div>

                    {/* Dual Section Grid: What is our mistake? vs How we improve it */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      
                      {/* Left: What Is Our Mistake? */}
                      <div className="lg:col-span-6 p-4 sm:p-5 rounded-2xl bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 space-y-2.5">
                        <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>What Is Our Mistake?</span>
                        </div>

                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {issue.title}
                        </h3>

                        <p className="text-xs text-slate-700 dark:text-gray-300 leading-relaxed">
                          {details.mistakeSummary}
                        </p>

                        <div className="pt-1 text-[11px] text-slate-600 dark:text-gray-400">
                          <strong className="text-rose-700 dark:text-rose-400 font-bold">Why it hurts rankings: </strong>
                          {issue.impact}
                        </div>
                      </div>

                      {/* Right: How We Improve It */}
                      <div className="lg:col-span-6 p-4 sm:p-5 rounded-2xl bg-indigo-50/40 dark:bg-indigo-950/10 border border-indigo-100 dark:border-indigo-900/30 space-y-3 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
                            <Wrench className="w-4 h-4 shrink-0" />
                            <span>How We Improve It</span>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-800 dark:text-gray-200 font-medium leading-relaxed">
                            {issue.recommendation}
                          </p>

                          {details.steps && details.steps.length > 0 && (
                            <ul className="text-xs text-slate-600 dark:text-gray-400 space-y-1 list-disc list-inside pt-1">
                              {details.steps.slice(0, 2).map((st, sidx) => (
                                <li key={sidx} className="truncate" title={st}>
                                  {st}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Interactive Action Buttons */}
                        <div className="pt-2 flex flex-wrap items-center gap-2.5">
                          <button
                            onClick={() => handleOpenImprovementModal(issue)}
                            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer"
                          >
                            <Wrench className="w-3.5 h-3.5" />
                            <span>How to Improve This Issue</span>
                          </button>

                          <button
                            onClick={() => handleToggleResolved(issue.id)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border ${
                              isResolved
                                ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                                : 'bg-white dark:bg-[#11131a] text-slate-700 dark:text-gray-200 border-slate-200 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-[#1b1e2b]'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{isResolved ? 'Resolved ✓' : 'Mark as Fixed'}</span>
                          </button>
                        </div>
                      </div>

                    </div>

                    {/* Optional Quick Code Snippet Box */}
                    {issue.codeSnippet && (
                      <div className="mt-4 relative rounded-xl bg-[#0a0b10] border border-gray-800 text-gray-200 p-3 font-mono text-xs overflow-x-auto">
                        <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold mb-1">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                            READY-TO-USE CODE FIX
                          </span>
                          <button
                            onClick={() => handleCopyCode(issue.id, issue.codeSnippet!)}
                            className="flex items-center gap-1 text-gray-400 hover:text-white cursor-pointer"
                          >
                            {copiedCodeId === issue.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            {copiedCodeId === issue.id ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                        <code className="text-emerald-400">{issue.codeSnippet}</code>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

          </div>
        )}

      </main>

      {/* Interactive Mistake Improvement Guide Modal */}
      <HowToImproveModal
        isOpen={isImprovementModalOpen}
        issue={selectedIssueForImprovement}
        domain={audit.domain}
        url={audit.url}
        onClose={handleCloseImprovementModal}
        isResolved={selectedIssueForImprovement ? resolvedIssueIds.has(selectedIssueForImprovement.id) : false}
        onToggleResolved={handleToggleResolved}
        onReAnalyze={onReAnalyze}
      />
    </div>
  );
};
