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
import { AdSenseSlot } from './components/AdSenseSlot';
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
  const [targetLessonId, setTargetLessonId] = useState<string | undefined>(undefined);
  const [platformFocus, setPlatformFocus] = useState<'mt5-xm' | 'tradingview'>('mt5-xm');

  const handleNavigate = (tab: NavTab, lessonId?: string) => {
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

      {/* Top Inline Ad Banner */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <AdSenseSlot
          key={`${activeTab}-top`}
          slotId="7450953794"
          format="horizontal"
          label="fx_kelvin"
        />
      </div>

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

        {/* Bottom Inline Ad Section (Full-Width Banner + 2-Column Ad Grid) */}
        <section
          aria-label="Sponsored Advertisements"
          className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4"
        >
          <AdSenseSlot
            key={`${activeTab}-bottom-wide`}
            slotId="7450953794"
            format="auto"
            label="fx_kelvin"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AdSenseSlot
              key={`${activeTab}-bottom-left`}
              slotId="7450953794"
              format="rectangle"
              label="fx_kelvin"
            />
            <AdSenseSlot
              key={`${activeTab}-bottom-right`}
              slotId="7450953794"
              format="rectangle"
              label="fx_kelvin"
            />
          </div>
        </section>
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