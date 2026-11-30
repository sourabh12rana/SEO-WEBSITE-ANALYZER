import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AnalyzingPage } from './pages/AnalyzingPage';
import { DashboardPage } from './pages/DashboardPage';
import { HistoryPage } from './pages/HistoryPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { UserProfilePage } from './pages/UserProfilePage';
import { AuthModal } from './components/AuthModals';
import { CompareModal } from './components/CompareModal';
import { SEOAuditResult } from './types';
import { SAMPLE_AUDITS } from './utils/mockAudits';
import { AlertCircle, RotateCcw } from 'lucide-react';

function AppContent() {
  const { saveAudit } = useAuth();
  const [currentView, setCurrentView] = useState<string>('home');
  const [targetUrl, setTargetUrl] = useState<string>('');
  const [currentAudit, setCurrentAudit] = useState<SEOAuditResult | null>(() => {
    // Default to the featured Stripe audit for immediate preview if desired or null
    return SAMPLE_AUDITS['https://stripe.com'] || null;
  });
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Modals state
  const [authModalState, setAuthModalState] = useState<{
    isOpen: boolean;
    type: 'login' | 'signup' | 'forgot';
  }>({
    isOpen: false,
    type: 'login',
  });

  const [compareModalState, setCompareModalState] = useState<{
    isOpen: boolean;
    auditA: SEOAuditResult | null;
    auditB: SEOAuditResult | null;
  }>({
    isOpen: false,
    auditA: null,
    auditB: null,
  });

  const handleStartAnalysis = (url: string) => {
    let formattedUrl = url.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }
    setTargetUrl(formattedUrl);
    setAnalysisError(null);
    setCurrentView('analyzing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalysisComplete = (result: SEOAuditResult) => {
    setCurrentAudit(result);
    saveAudit(result);
    setCurrentView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalysisError = (errMessage: string) => {
    setAnalysisError(errMessage);
    // If external site failed, fallback to mock audit for rich demonstration
    const fallbackAudit = SAMPLE_AUDITS['https://stripe.com'];
    if (fallbackAudit) {
      const synthetic = {
        ...fallbackAudit,
        id: 'audit_' + Date.now(),
        url: targetUrl,
        domain: targetUrl.replace(/^https?:\/\//i, '').split('/')[0],
        analyzedAt: new Date().toISOString(),
      };
      setCurrentAudit(synthetic);
      saveAudit(synthetic);
      setCurrentView('dashboard');
    } else {
      setCurrentView('home');
    }
  };

  const handleSelectAudit = (audit: SEOAuditResult) => {
    setCurrentAudit(audit);
    setCurrentView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCompare = (auditA: SEOAuditResult, auditB: SEOAuditResult) => {
    setCompareModalState({
      isOpen: true,
      auditA,
      auditB,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0b10] text-slate-900 dark:text-gray-100 font-sans transition-colors selection:bg-indigo-600 selection:text-white">
      
      {/* Global Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={view => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        hasActiveAudit={Boolean(currentAudit)}
        onOpenAuthModal={type => setAuthModalState({ isOpen: true, type })}
      />

      {/* Global Error Banner */}
      {analysisError && (
        <div className="bg-rose-600 text-white px-4 py-2.5 text-xs font-semibold flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2 max-w-4xl mx-auto w-full">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Target website blocked live crawler ({analysisError}). Generated synthetic diagnostic model.</span>
          </div>
          <button
            onClick={() => setAnalysisError(null)}
            className="text-white hover:underline text-xs"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main View Router */}
      <div className="flex-1">
        {currentView === 'home' && (
          <HomePage
            onStartAnalysis={handleStartAnalysis}
            onNavigate={view => {
              setCurrentView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'analyzing' && (
          <AnalyzingPage
            targetUrl={targetUrl}
            onAnalysisComplete={handleAnalysisComplete}
            onError={handleAnalysisError}
          />
        )}

        {currentView === 'dashboard' && currentAudit && (
          <DashboardPage
            audit={currentAudit}
            onReAnalyze={handleStartAnalysis}
            onNavigate={view => {
              setCurrentView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'history' && (
          <HistoryPage
            onSelectAudit={handleSelectAudit}
            onOpenCompare={handleOpenCompare}
            onNavigateHome={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'features' && (
          <FeaturesPage
            onStartAudit={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'how-it-works' && (
          <HowItWorksPage
            onStartAudit={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'about' && <AboutPage />}

        {currentView === 'contact' && <ContactPage />}

        {currentView === 'profile' && (
          <UserProfilePage
            onNavigateHistory={() => {
              setCurrentView('history');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </div>

      {/* Global Footer */}
      <Footer
        onNavigate={view => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Auth Modals (Login, Sign Up, Forgot Password) */}
      <AuthModal
        isOpen={authModalState.isOpen}
        type={authModalState.type}
        onClose={() => setAuthModalState(prev => ({ ...prev, isOpen: false }))}
        onSwitchType={type => setAuthModalState({ isOpen: true, type })}
      />

      {/* Side-by-Side Benchmark Compare Modal */}
      {compareModalState.isOpen && compareModalState.auditA && compareModalState.auditB && (
        <CompareModal
          isOpen={compareModalState.isOpen}
          onClose={() => setCompareModalState(prev => ({ ...prev, isOpen: false }))}
          auditA={compareModalState.auditA}
          auditB={compareModalState.auditB}
        />
      )}

    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
