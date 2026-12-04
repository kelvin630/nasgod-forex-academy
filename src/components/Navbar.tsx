import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, LayoutDashboard, LogIn } from 'lucide-react';
import { NavTab } from '../types/academy';
import { NASGOD_LOGO_URL } from '../data/curriculum';
import { useAuth } from '../context/AuthContext';
import { EASE_EXPO } from './MotionPrimitives';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'ai-analyser', label: 'AI Chart Analyser' },
  { id: 'beginner-course', label: 'Beginner Course' },
  { id: 'mentorship', label: '1-on-1 Mentorship' },
  { id: 'propfirm', label: 'Propfirm & Broker' },
  { id: 'calculator', label: 'Calculator' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact Us' },
];

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { firebaseUser, setAuthModalOpen } = useAuth();

  const handleNavClick = (id: NavTab) => {
    onSelectTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Mark */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer rounded-lg"
        >
          <img
            src={NASGOD_LOGO_URL}
            alt="NASGOD Forex Academy Logo"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full object-cover border border-slate-200 bg-white"
          />
          <span className="font-display font-extrabold text-lg tracking-tight text-[#0A0A0A] whitespace-nowrap shrink-0">
            NASGOD
          </span>
        </motion.button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0077B6] font-semibold'
                    : 'text-slate-600 hover:text-[#0A0A0A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#0077B6] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Dashboard Link + Primary Action */}
        <div className="flex items-center gap-4 shrink-0">
          {firebaseUser ? (
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-[#0077B6] text-white'
                  : 'bg-[#0A0A0A] text-white hover:bg-[#0077B6]'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'text-[#0077B6]'
                    : 'text-slate-600 hover:text-[#0A0A0A]'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0077B6] rounded-lg hover:bg-[#006298] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            </div>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#0A0A0A] hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_EXPO }}
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-3"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeTab === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18, delay: idx * 0.03 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#0077B6]/10 text-[#0077B6] font-semibold'
                        : 'text-[#0A0A0A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0077B6] hover:bg-[#F8FAFC] cursor-pointer sm:hidden"
              >
                Student Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
