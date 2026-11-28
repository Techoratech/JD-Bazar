import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import Logo from './Logo';

// Smooth comfortable timing: 2.2s total (gives eyes time to register logo + tagline, then smoothly cross-fades)
const SPLASH_DURATION = 2200;

export default function SplashScreen({ onFinish }) {
  const [progressComplete, setProgressComplete] = useState(false);

  useEffect(() => {
    // Progress bar fills over 1.8s
    const progressTimer = setTimeout(() => {
      setProgressComplete(true);
    }, 1800);

    // Gracefully finish after full duration
    const finishTimer = setTimeout(() => {
      onFinish();
    }, SPLASH_DURATION);

    return () => {
      clearTimeout(progressTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white overflow-hidden select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.02,
        transition: {
          duration: 0.5,
          ease: [0.25, 0.1, 0.25, 1],
        },
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Background Soft Warm Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF5] via-[#FFFBF0] to-white" />

      {/* Gentle Ambient Glow (GPU accelerated transform) */}
      <motion.div
        aria-hidden
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-brand-yellow/25 blur-3xl pointer-events-none"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [0.8, 1.1, 1], opacity: [0, 0.7, 0.5] }}
        transition={{ duration: 2.0, ease: 'easeInOut' }}
      />

      {/* Main Center Content Card */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-sm w-full">
        {/* Logo with Smooth Gentle Scale */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="relative"
        >
          <Logo size="hero" showTagline={false} animated={true} />
        </motion.div>

        {/* Tagline Animation with Smooth Fade & Lift */}
        <motion.div
          className="mt-5 flex flex-col items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-base sm:text-lg font-bold text-stone-900 tracking-tight">
            Aapka apna bazar,{' '}
            <span className="text-[#0C831F]">
              ab minutes mein.
            </span>
          </p>

          {/* Delivery Promise Badge */}
          <div className="mt-3 inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-[#0C831F] px-3.5 py-1 rounded-full text-xs font-bold tracking-wide">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#0C831F] opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0C831F]" />
            </span>
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Express Doorstep Delivery</span>
          </div>
        </motion.div>

        {/* Smooth App Loading Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          className="mt-6 w-44 h-1 rounded-full bg-stone-200 overflow-hidden"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-[#0C831F]"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{
              duration: 1.8,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          />
        </motion.div>

        {/* Skip button for rapid interaction */}
        <motion.button
          onClick={onFinish}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.3 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-stone-400 hover:text-stone-700 transition-colors"
        >
          <span>Skip</span>
          <ArrowRight className="w-3 h-3" />
        </motion.button>
      </div>
    </motion.div>
  );
}
