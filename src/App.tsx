import { ArticlesSection } from './components/ArticlesSection';
import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { HomeHero } from './components/HomeHero';
import { UserDashboard } from './components/UserDashboard';
import { AIChartAnalyser } from './components/AIChartAnalyser';
import { BeginnerCourse } from './components/BeginnerCourse';
import { PaidMentorship } from './components/PaidMentorship';
import { PropfirmSection } from './components/PropfirmSection';
import { CalculatorSection } from './components/CalculatorSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { PlatformSetupSection } from './components/PlatformSetupSection';
import { Footer } from './components/Footer';
import { ScrollProgressBar, EASE_EXPO } from './components/MotionPrimitives';
import { NavTab } from './types/academy';
import { LegalPolicies, type LegalSectionId } from './components/LegalPolicies';

function DelayedAuthPrompt() {
  const { firebaseUser, authReady, setAuthModalOpen } = useAuth();
  const hasPromptedRef = useRef(false);

  return null;
}

function AcademyApp() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');

  useEffect(() => {
    const validTabs: NavTab[] = [
      'home',
      'dashboard',
      'ai-analyser',
      'beginner-course',
      'platform-setup',
      'mentorship',
      'propfirm',
      'calculator',
      'reviews',
      'contact', 'privacy', 'terms', 'disclaimer',
    ];

    const syncTabFromLocation = () => {
      const hashTab = window.location.hash.replace(/^#/, '').trim() as NavTab;
      if (!hashTab) {
        setActiveTab('home');
        return;
      }
      if (validTabs.includes(hashTab)) {
        setActiveTab(hashTab);
      }
    };

    syncTabFromLocation();
    window.addEventListener('popstate', syncTabFromLocation);
    window.addEventListener('hashchange', syncTabFromLocation);
    return () => {
      window.removeEventListener('popstate', syncTabFromLocation);
      window.removeEventListener('hashchange', syncTabFromLocation);
    };
  }, []);

  const [targetLessonId, setTargetLessonId] = useState<string | undefined>(undefined);
  const [platformFocus, setPlatformFocus] = useState<'mt5-xm' | 'tradingview'>('mt5-xm');

  const syncHash = (tab: NavTab) => {
    if (typeof window === 'undefined') return;
    const nextHash = `#${tab}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState({ tab }, '', nextHash);
    }
  };

  const handleNavigate = (tab: NavTab, lessonId?: string) => {
    syncHash(tab);
    setTargetLessonId(lessonId);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPlatformGuide = (focus: 'mt5-xm' | 'tradingview') => {
    syncHash('platform-setup');
    setPlatformFocus(focus);
    setActiveTab('platform-setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
      <DelayedAuthPrompt />
      <ScrollProgressBar />
      <Navbar activeTab={activeTab} onSelectTab={(tab) => handleNavigate(tab)} />

      <main className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
          >
            {activeTab === 'home' && (
              <HomeHero
                onNavigate={(tab) => handleNavigate(tab)}
                onOpenPlatformGuide={handleOpenPlatformGuide}
              />
            )}
            {activeTab === 'dashboard' && <UserDashboard onNavigate={handleNavigate} />}
            {activeTab === 'ai-analyser' && <AIChartAnalyser />}
            {activeTab === 'beginner-course' && (
              <BeginnerCourse
                initialLessonId={targetLessonId}
                onNavigate={(tab) => handleNavigate(tab)}
              />
            )}
            {activeTab === 'platform-setup' && (
              <PlatformSetupSection
                initialFocus={platformFocus}
                onNavigate={(tab) => handleNavigate(tab)}
              />
            )}
            {activeTab === 'mentorship' && <PaidMentorship />}
            {activeTab === 'propfirm' && <PropfirmSection />}
            {activeTab === 'calculator' && <CalculatorSection />}
            {activeTab === 'reviews' && <ReviewsSection />}
            {activeTab === 'contact' && <ContactSection />}
            {(['privacy', 'terms', 'disclaimer'] as const).includes(activeTab as LegalSectionId) && (
  <LegalPolicies initialSection={activeTab as LegalSectionId} />
)}
          </motion.div>
        </AnimatePresence>

      </main>

      <ArticlesSection />
      <Footer onNavigate={(tab) => handleNavigate(tab)} />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AuthProvider>
          <AcademyApp />
        </AuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}