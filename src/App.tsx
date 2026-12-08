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

function DelayedAuthPrompt() {
  const { firebaseUser, authReady, setAuthModalOpen } = useAuth();
  const hasPromptedRef = useRef(false);

  useEffect(() => {
    if (!authReady || firebaseUser || hasPromptedRef.current) return;

    const timer = window.setTimeout(() => {
      hasPromptedRef.current = true;
      setAuthModalOpen(true);
    }, 120000); // 2 minutes (120,000 ms)

    return () => {
      window.clearTimeout(timer);
    };
  }, [authReady, firebaseUser, setAuthModalOpen]);

  return null;
}

function AcademyApp() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  useEffect(() => {
    const validTabs = ['home', 'beginner', 'analyser', 'calculator', 'propfirm', 'mentorship', 'dashboard'];
    const syncTabFromHash = () => {
      const raw = window.location.hash.replace(/^#/, '').trim();
      if (!raw) {
        setActiveTab('home' as NavTab);
        return;
      }
      if (validTabs.includes(raw)) {
        setActiveTab(raw as NavTab);
      }
    };
    syncTabFromHash();
    window.addEventListener('popstate', syncTabFromHash);
    window.addEventListener('hashchange', syncTabFromHash);
    return () => {
      window.removeEventListener('popstate', syncTabFromHash);
      window.removeEventListener('hashchange', syncTabFromHash);
    };
  }, []);
  const [targetLessonId, setTargetLessonId] = useState<string | undefined>(undefined);
  const [platformFocus, setPlatformFocus] = useState<'mt5-xm' | 'tradingview'>('mt5-xm');

  const handleNavigate = (tab: NavTab, lessonId?: string) => {
    if (typeof window !== 'undefined' && arguments.length > 0 && arguments[0]) {
      const nextHash = `#${arguments[0]}`;
      if (window.location.hash !== nextHash) window.history.pushState(null, '', nextHash);
    }
    setTargetLessonId(lessonId);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPlatformGuide = (focus: 'mt5-xm' | 'tradingview') => {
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
          </motion.div>
        </AnimatePresence>

      </main>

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