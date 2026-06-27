/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Keyboard, ArrowLeft, ArrowRight, Activity } from 'lucide-react';
import { HpiStatement } from '../types';

interface BinaryTriageProps {
  statement: HpiStatement;
  currentIndex: number;
  totalCount: number;
  onAnswer: (agree: boolean, latencyMs: number) => void;
  assessmentType?: 'HPI' | 'HDS' | 'MVPI';
}

export default function BinaryTriage({
  statement,
  currentIndex,
  totalCount,
  onAnswer,
  assessmentType = 'HPI',
}: BinaryTriageProps) {
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const [leftActive, setLeftActive] = useState(false);
  const [rightActive, setRightActive] = useState(false);
  
  const isHds = assessmentType === 'HDS';
  const isMvpi = assessmentType === 'MVPI';
  
  // Timing engine
  const startTimeRef = useRef<number>(performance.now());

  // Reset timer on statement change
  useEffect(() => {
    startTimeRef.current = performance.now();
    setDirection(null);
  }, [statement.id]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setLeftActive(true);
        triggerAnswer(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setRightActive(true);
        triggerAnswer(true);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        setLeftActive(false);
      } else if (event.key === 'ArrowRight') {
        setRightActive(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [statement, onAnswer]);

  const triggerAnswer = (agree: boolean) => {
    if (direction !== null) return; // Prevent double trigger
    
    const endTime = performance.now();
    const latency = Math.round(endTime - startTimeRef.current);
    
    setDirection(agree ? 'right' : 'left');
    
    // Tiny delay for swipe transition to render before state updates
    setTimeout(() => {
      onAnswer(agree, latency);
      setLeftActive(false);
      setRightActive(false);
    }, 180);
  };

  // Percent completed
  const progressPercent = Math.round((currentIndex / totalCount) * 100);

  // Swipe animation variants
  const cardVariants = {
    enter: (dir: 'left' | 'right' | null) => ({
      x: dir === 'right' ? 300 : dir === 'left' ? -300 : 0,
      opacity: 0,
      scale: 0.95,
      rotate: dir === 'right' ? 5 : dir === 'left' ? -5 : 0
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 30
      }
    },
    exit: (dir: 'left' | 'right' | null) => ({
      x: dir === 'right' ? 400 : dir === 'left' ? -400 : 0,
      opacity: 0,
      scale: 0.9,
      rotate: dir === 'right' ? 10 : dir === 'left' ? -10 : 0,
      transition: {
        duration: 0.15,
        ease: 'easeIn'
      }
    })
  };

  // Theme styles mapping
  const metricColorClass = isHds ? 'text-rose-600' : isMvpi ? 'text-amber-600' : 'text-teal-600';
  const progressGradient = isHds ? 'from-orange-500 to-rose-600' : isMvpi ? 'from-amber-400 to-orange-500' : 'from-orange-500 to-teal-500';
  const agreeBorderClass = isHds ? 'border-rose-200 hover:border-rose-400' : isMvpi ? 'border-amber-200 hover:border-amber-400' : 'border-teal-200 hover:border-teal-400';
  const agreeBgClass = isHds ? 'bg-rose-100 text-rose-600' : isMvpi ? 'bg-amber-100 text-amber-600' : 'bg-teal-100 text-teal-600';
  const agreeActiveRingClass = isHds ? 'ring-2 ring-rose-500 bg-rose-50 border-rose-500' : isMvpi ? 'ring-2 ring-amber-500 bg-amber-50 border-amber-500' : 'ring-2 ring-teal-500 bg-teal-50 border-teal-500';
  const keyboardAgreeClass = isHds ? 'bg-rose-500 border-rose-600' : isMvpi ? 'bg-amber-500 border-amber-600' : 'bg-teal-500 border-teal-600';
  const keyboardIndicatorColor = isHds ? 'text-rose-400' : isMvpi ? 'text-amber-400' : 'text-teal-400';

  return (
    <div id="binary-triage-container" class="flex flex-col items-center w-full max-w-2xl mx-auto px-4 py-6">
      
      {/* Header and Progress Meter */}
      <div id="triage-progress-section" class="w-full mb-8">
        <div class="flex justify-between items-center text-xs font-mono text-slate-500 mb-2">
          <span class={`flex items-center gap-1.5 font-medium ${metricColorClass}`}>
            <Activity class="w-3.5 h-3.5 animate-pulse" />
            {isHds ? "LIVE DERAILER TRIAGE CAPTURE" : isMvpi ? "LIVE MOTIVES & VALUES TRIAGE" : "LIVE METRICS CAPTURE"}
          </span>
          <span>{currentIndex + 1} of {totalCount} ({progressPercent}%)</span>
        </div>
        <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <motion.div 
            class={`h-full bg-gradient-to-r ${progressGradient}`}
            initial={{ width: `${progressPercent}%` }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
      </div>

      {/* Main Swipe Stage */}
      <div id="swipe-card-stage" class="relative w-full h-[320px] sm:h-[280px] flex items-center justify-center mb-8">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={statement.id}
            custom={direction}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            class="absolute w-full h-full bg-white rounded-2xl border border-slate-100 shadow-xl p-8 flex flex-col justify-between cursor-default select-none group"
            style={{ touchAction: 'none' }}
          >
            {/* Top scale metadata */}
            <div class="flex justify-between items-center border-b border-slate-100 pb-3">
              <span class="text-xs font-mono text-slate-400 uppercase tracking-widest">
                SCALE: {statement.scale}
              </span>
              <span class="text-xs bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded">
                HIC: {statement.subscale}
              </span>
            </div>

            {/* Core statement content */}
            <div class="my-auto py-4 text-center">
              <p class="text-xl sm:text-2xl font-serif text-slate-800 font-medium tracking-tight leading-relaxed">
                "{statement.text}"
              </p>
            </div>

            {/* Bottom help indicators */}
            <div class="flex justify-between text-xs font-mono text-slate-400 pt-3 border-t border-slate-50">
              <span class="flex items-center gap-1">
                <ChevronLeft class="w-3 h-3 text-orange-400" /> Disagree (Left Arrow)
              </span>
              <span class="flex items-center gap-1">
                Agree (Right Arrow) <ChevronRight class={`w-3 h-3 ${keyboardIndicatorColor}`} />
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Touch Button Controls & Dual-Color Keyboard helper */}
      <div id="dual-color-keyboard-controls" class="w-full flex flex-col items-center gap-6">
        
        {/* Large, satisfying click targets for mice/touch */}
        <div class="w-full grid grid-cols-2 gap-4">
          <button
            id="triage-btn-disagree"
            onClick={() => triggerAnswer(false)}
            onMouseDown={() => setLeftActive(true)}
            onMouseUp={() => setLeftActive(false)}
            onMouseLeave={() => setLeftActive(false)}
            class={`flex flex-col items-center justify-center p-4 rounded-xl border border-orange-200 bg-white transition-all duration-100 cursor-pointer shadow-sm group hover:border-orange-400 active:scale-95 ${
              leftActive ? 'ring-2 ring-orange-500 bg-orange-50 border-orange-500 scale-98 shadow-inner' : ''
            }`}
          >
            <div class={`w-10 h-10 rounded-full flex items-center justify-center bg-orange-100 transition-colors ${leftActive ? 'bg-orange-500 text-white' : 'text-orange-600'}`}>
              <ChevronLeft class="w-5 h-5" />
            </div>
            <span class="text-sm font-semibold text-slate-700 mt-2">DISAGREE</span>
            <span class="text-2xs font-mono text-slate-400 mt-0.5">FALSE</span>
          </button>

          <button
            id="triage-btn-agree"
            onClick={() => triggerAnswer(true)}
            onMouseDown={() => setRightActive(true)}
            onMouseUp={() => setRightActive(false)}
            onMouseLeave={() => setRightActive(false)}
            class={`flex flex-col items-center justify-center p-4 rounded-xl border bg-white transition-all duration-100 cursor-pointer shadow-sm group active:scale-95 ${agreeBorderClass} ${
              rightActive ? agreeActiveRingClass + ' scale-98 shadow-inner' : ''
            }`}
          >
            <div class={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${rightActive ? (isHds ? 'bg-rose-500' : isMvpi ? 'bg-amber-500' : 'bg-teal-500') + ' text-white' : agreeBgClass}`}>
              <ChevronRight class="w-5 h-5" />
            </div>
            <span class="text-sm font-semibold text-slate-700 mt-2">AGREE</span>
            <span class="text-2xs font-mono text-slate-400 mt-0.5">TRUE</span>
          </button>
        </div>

        {/* Dual-Color Keyboard Layout representation */}
        <div class="flex flex-col items-center bg-slate-100/80 border border-slate-200/50 rounded-xl px-5 py-3.5 w-full">
          <div class="flex items-center gap-2 text-xs font-mono text-slate-500 mb-2">
            <Keyboard class="w-3.5 h-3.5" />
            KEYBOARD SHORTCUTS ENABLED
          </div>
          
          <div class="flex items-center gap-3">
            {/* Left Arrow Keycap */}
            <div class="flex items-center gap-1.5">
              <div class={`w-10 h-10 rounded-lg flex items-center justify-center font-mono font-bold text-xs border border-b-4 transition-all duration-100 select-none shadow-sm ${
                leftActive 
                  ? 'bg-orange-500 border-orange-600 text-white translate-y-0.5 border-b-0 mt-[4px]' 
                  : 'bg-white border-slate-300 border-b-slate-400 text-slate-700 active:translate-y-0.5 active:border-b-0'
              }`}>
                <ArrowLeft class="w-4 h-4" />
              </div>
              <span class="text-xs font-semibold text-slate-600 font-mono">Disagree (False)</span>
            </div>

            <div class="h-6 w-px bg-slate-300" />

            {/* Right Arrow Keycap */}
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-semibold text-slate-600 font-mono">Agree (True)</span>
              <div class={`w-10 h-10 rounded-lg flex items-center justify-center font-mono font-bold text-xs border border-b-4 transition-all duration-100 select-none shadow-sm ${
                rightActive 
                  ? `${keyboardAgreeClass} text-white translate-y-0.5 border-b-0 mt-[4px]` 
                  : 'bg-white border-slate-300 border-b-slate-400 text-slate-700 active:translate-y-0.5 active:border-b-0'
              }`}>
                <ArrowRight class="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
