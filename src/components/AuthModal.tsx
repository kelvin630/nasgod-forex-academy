import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Mail, CheckCircle2, AlertCircle, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { NASGOD_LOGO_URL } from '../data/curriculum';
import { EASE_EXPO } from './MotionPrimitives';

export function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    firebaseUser,
    needsEmailVerification,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    resendVerification,
    refreshVerification,
  } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('Ghana');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleGoogle = async () => {
    setErrorMsg('');
    setInfoMsg('');
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In failed.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    setLoading(true);
    try {
      if (mode === 'signin') {
        await signInWithEmail(email, password);
      } else {
        if (!name.trim()) {
          setErrorMsg('Please enter your full name.');
          setLoading(false);
          return;
        }
        await signUpWithEmail(name, email, password, country);
        setInfoMsg(
          'Account created! A verification email was sent to your inbox. Please verify your email or use Google Sign-In for instant cloud access.'
        );
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message : 'Authentication failed.';
      if (raw.includes('operation-not-allowed')) {
        setErrorMsg(
          'Email/Password sign-in is not yet enabled in the Firebase Console (Authentication → Sign-in method → Email/Password). Use Google Sign-In for instant verified access or continue in Guest Preview.'
        );
      } else if (raw.includes('invalid-credential') || raw.includes('wrong-password')) {
        setErrorMsg('Incorrect email or password. Please check your credentials.');
      } else if (raw.includes('email-already-in-use')) {
        setErrorMsg('An account with this email already exists. Switch to Sign In.');
      } else {
        setErrorMsg(raw);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 sm:p-8 relative"
          >
            <motion.button
              type="button"
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.18 }}
              onClick={() => setAuthModalOpen(false)}
              aria-label="Close sign in dialog"
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-[#0A0A0A] hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </motion.button>

        <div className="flex items-center gap-3 mb-6">
          <img
            src={NASGOD_LOGO_URL}
            alt="NASGOD"
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-full object-cover border border-slate-200"
          />
          <div>
            <h2 id="auth-modal-title" className="text-xl font-bold text-[#0A0A0A]">
              NASGOD Student Portal
            </h2>
            <p className="text-xs text-slate-500">
              Sync your course progress, XP &amp; quiz scores
            </p>
          </div>
        </div>

        {needsEmailVerification && firebaseUser && (
          <div className="mb-5 p-4 rounded-xl bg-[#0077B6]/10 border border-[#0077B6]/20 text-sm">
            <div className="flex items-start gap-2.5 text-[#0A0A0A] font-medium mb-2">
              <Mail className="w-4 h-4 text-[#0077B6] mt-0.5 shrink-0" />
              <span>Verify {firebaseUser.email} to unlock Cloud Firestore sync</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                type="button"
                onClick={async () => {
                  const ok = await refreshVerification();
                  if (!ok) {
                    setInfoMsg('Email not verified yet — check your inbox and click the link.');
                  }
                }}
                className="px-3 py-1.5 bg-[#0077B6] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                I&apos;ve Verified My Email
              </button>
              <button
                type="button"
                onClick={async () => {
                  await resendVerification();
                  setInfoMsg('Verification email resent.');
                }}
                className="px-3 py-1.5 border border-slate-300 text-xs font-semibold rounded-lg bg-white cursor-pointer"
              >
                Resend Link
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div className="mb-4 p-3 rounded-lg bg-[#0077B6]/10 border border-[#0077B6]/25 text-xs text-[#0077B6] flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{infoMsg}</span>
          </div>
        )}

        <motion.button
          type="button"
          disabled={loading}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGoogle}
          className="w-full py-2.5 px-4 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
            />
          </svg>
          <span>Continue with Google (Recommended)</span>
        </motion.button>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <div className="flex-1 h-px bg-slate-200" />
          <span>or use email</span>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        <div className="flex rounded-lg bg-[#F8FAFC] p-1 border border-slate-200 mb-4">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMsg('');
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              mode === 'signin' ? 'bg-white text-[#0A0A0A] shadow-xs' : 'text-slate-500'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg('');
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              mode === 'signup' ? 'bg-white text-[#0A0A0A] shadow-xs' : 'text-slate-500'
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleEmailSubmit} className="space-y-3">
          {mode === 'signup' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Kelvin Amissah"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Ghana"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="trader@example.com"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-2.5 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Please wait...' : mode === 'signin' ? 'Sign In with Email' : 'Create Account'}
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
