/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
  const [selected, setSelected] = useState<'left' | 'right' | null>(null);
  const startTimeRef = useRef<number>(performance.now());

  useEffect(() => {
    startTimeRef.current = performance.now();
    setSelected(null);
  }, [statement.id]);

  const triggerAnswer = (agree: boolean) => {
    if (selected !== null) return;
    const latency = Math.round(performance.now() - startTimeRef.current);
    setSelected(agree ? 'right' : 'left');
    setTimeout(() => onAnswer(agree, latency), 140);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        triggerAnswer(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        triggerAnswer(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [statement.id, selected, onAnswer]);

  const progressPercent = Math.round((currentIndex / totalCount) * 100);

  return (
    <div id="binary-triage-container" className="w-full max-w-2xl mx-auto px-4 space-y-6">
      {/* Progress */}
      <div id="triage-progress-section" className="space-y-2">
        <div className="flex justify-between items-baseline text-xs font-mono text-slate-600 tabular-nums">
          <span className="font-medium text-slate-900">{assessmentType}</span>
          <span>
            {currentIndex + 1} / {totalCount} ({progressPercent}%)
          </span>
        </div>
        <div className="w-full h-1 bg-slate-200 overflow-hidden rounded-full">
          <div
            className="h-full bg-slate-900 transition-all duration-150"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Statement surface */}
      <div id="swipe-card-stage" className="min-h-[240px] flex items-stretch">
        <AnimatePresence mode="wait">
          <motion.div
            key={statement.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: selected === 'right' ? 24 : -24 }}
            transition={{ duration: 0.14 }}
            className="w-full bg-white rounded-lg border border-slate-200 p-6 sm:p-10 flex flex-col justify-between gap-6 select-none"
          >
            <div className="text-xs font-mono text-slate-500 flex flex-wrap items-center gap-2">
              <span>{statement.scale}</span>
              <span aria-hidden="true">·</span>
              <span>{statement.subscale}</span>
            </div>

            <p className="text-xl sm:text-2xl text-slate-900 font-medium leading-snug tracking-tight">
              {statement.text}
            </p>

            <div className="text-xs text-slate-400 font-mono">
              Respond with True or False.
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div id="dual-color-keyboard-controls" className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            id="triage-btn-disagree"
            type="button"
            onClick={() => triggerAnswer(false)}
            className={`min-h-[52px] px-4 py-3 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              selected === 'left'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-900 border-slate-300 hover:border-slate-900 hover:bg-slate-50'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Disagree</span>
            <span className={`text-xs font-mono ${selected === 'left' ? 'text-slate-300' : 'text-slate-400'}`}>
              (False)
            </span>
          </button>

          <button
            id="triage-btn-agree"
            type="button"
            onClick={() => triggerAnswer(true)}
            className={`min-h-[52px] px-4 py-3 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              selected === 'right'
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-900 border-slate-300 hover:border-teal-700 hover:bg-teal-50/40'
            }`}
          >
            <span>Agree</span>
            <span className={`text-xs font-mono ${selected === 'right' ? 'text-teal-100' : 'text-slate-400'}`}>
              (True)
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-center text-xs font-mono text-slate-500">
          Keyboard: Left arrow for Disagree, Right arrow for Agree
        </p>
      </div>
    </div>
  );
}
