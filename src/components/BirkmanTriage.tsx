/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Check, ArrowRight, ArrowLeft, Keyboard, User, Users, ShieldCheck, HelpCircle as HelpIcon } from 'lucide-react';
import { UserResponse } from '../types';

interface BirkmanStatement {
  id: number;
  scale: string;
  dimension: string;
  contextA: string;
  contextB: string;
}

interface BirkmanTriageProps {
  statement: BirkmanStatement;
  currentIndex: number;
  totalCount: number;
  onAnswer: (statementId: number, context: 'A' | 'B', agree: boolean, latencyMs: number) => void;
  onComplete: () => void;
  allResponses: UserResponse[];
}

export default function BirkmanTriage({
  statement,
  currentIndex,
  totalCount,
  onAnswer,
  onComplete,
  allResponses,
}: BirkmanTriageProps) {
  const [activeTab, setActiveTab] = useState<'A' | 'B'>('A');
  const [startTimeA, setStartTimeA] = useState<number>(Date.now());
  const [startTimeB, setStartTimeB] = useState<number>(Date.now());

  // Check if answers already exist for the current statement
  const answerA = allResponses.find(r => r.statementId === statement.id && r.birkmanContext === 'A');
  const answerB = allResponses.find(r => r.statementId === statement.id && r.birkmanContext === 'B');

  // Reset timer on statement change or tab change
  useEffect(() => {
    setStartTimeA(Date.now());
    setStartTimeB(Date.now());
    setActiveTab('A'); // Default back to Context A for new statement
  }, [statement.id]);

  useEffect(() => {
    if (activeTab === 'A') {
      setStartTimeA(Date.now());
    } else {
      setStartTimeB(Date.now());
    }
  }, [activeTab]);

  // Keyboard events to make navigation fast and professional
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSelectAnswer(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSelectAnswer(true);
      } else if (e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setActiveTab('A');
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setActiveTab('B');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, statement.id, answerA, answerB]);

  const handleSelectAnswer = (agree: boolean) => {
    const latency = Date.now() - (activeTab === 'A' ? startTimeA : startTimeB);
    onAnswer(statement.id, activeTab, agree, latency);

    // Auto-advance tabs for fluidity: 
    // If we answered A and B is unanswered, automatically switch to B
    if (activeTab === 'A' && !answerB) {
      setTimeout(() => setActiveTab('B'), 150);
    }
  };

  const handleNextStatement = () => {
    if (currentIndex < totalCount - 1) {
      onComplete(); // Advance index in App state
    } else {
      onComplete(); // Triggers final submission inside App
    }
  };

  const progressPercent = Math.round((currentIndex / totalCount) * 100);
  const isStatementComplete = !!answerA && !!answerB;

  return (
    <div id="birkman-triage-root" className="w-full max-w-3xl mx-auto px-4 py-6 space-y-6">
      
      {/* Header with Title and Overall Progress */}
      <div className="bg-gradient-to-br from-amber-600 to-amber-700 text-white rounded-3xl p-6 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div className="flex items-center gap-2.5">
            <User className="w-6 h-6 text-amber-200" />
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                Birkman Method: Dual-Perspective Inventory
              </h2>
              <p className="text-3xs text-amber-150 font-mono">
                PERSPECTIVE-BASED BEHAVIORAL PROFILE & MANAGEMENT NEED ASSESSMENT
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-3xs font-mono font-bold px-2 py-1 bg-white/10 rounded-lg text-white">
              STATEMENT {currentIndex + 1} OF {totalCount}
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-4xs font-mono text-amber-200">
            <span>COMPLETION STATUS</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full h-1.5 bg-amber-950/40 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <p className="text-2xs sm:text-xs text-amber-100 leading-relaxed font-sans">
          This system evaluates your <strong>Usual Behavior</strong> (how you typically act in team settings) and your <strong>Needs / Expectations</strong> (what you require from managers & peers) in tandem. Both perspectives must be answered before proceeding.
        </p>
      </div>

      {/* Dual-tab perspective selector layout */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-6">
        
        {/* Toggle Tabs */}
        <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl">
          <button
            id="tab-birkman-context-a"
            onClick={() => setActiveTab('A')}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl text-2xs font-bold tracking-wide transition-all duration-200 cursor-pointer ${
              activeTab === 'A'
                ? 'bg-white text-amber-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50/50'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            CONTEXT A: HOW I ACT
            {answerA && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            )}
          </button>
          
          <button
            id="tab-birkman-context-b"
            onClick={() => setActiveTab('B')}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl text-2xs font-bold tracking-wide transition-all duration-200 cursor-pointer ${
              activeTab === 'B'
                ? 'bg-white text-amber-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50/50'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            CONTEXT B: WHAT I EXPECT
            {answerB && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            )}
          </button>
        </div>

        {/* Dynamic Context Statement Container */}
        <div className="relative min-h-[140px] flex flex-col justify-between border border-slate-150 rounded-2xl p-6 bg-slate-50/50">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-4xs font-mono font-bold text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-md uppercase tracking-wide">
                {statement.scale}
              </span>
              <span className="text-4xs font-mono text-slate-400">
                DIMENSION: {statement.dimension}
              </span>
            </div>
            <span className="text-3xs font-mono font-bold text-slate-400">
              {activeTab === 'A' ? 'USUAL BEHAVIOR' : 'PEER & MANAGER EXPECTATION'}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="text-center py-4 my-auto"
            >
              <p className="text-base sm:text-lg font-semibold text-slate-800 font-sans leading-relaxed">
                "{activeTab === 'A' ? statement.contextA : statement.contextB}"
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Perspective Status Indicator Bar */}
          <div className="flex justify-between items-center text-4xs font-mono text-slate-400 pt-3 border-t border-slate-100 mt-4">
            <span className="flex items-center gap-1">
              <ArrowLeft className="w-3 h-3 text-amber-500" /> False (Left Arrow)
            </span>
            <div className="flex gap-3">
              <span className={answerA ? 'text-emerald-600 font-bold' : 'text-slate-400'}>
                A: {answerA ? '✓ ANSWERED' : '○ PENDING'}
              </span>
              <span className={answerB ? 'text-emerald-600 font-bold' : 'text-slate-400'}>
                B: {answerB ? '✓ ANSWERED' : '○ PENDING'}
              </span>
            </div>
            <span className="flex items-center gap-1">
              True (Right Arrow) <ArrowRight className="w-3 h-3 text-amber-500" />
            </span>
          </div>
        </div>

        {/* Triage Answer Switches (True/False Binary Targets) */}
        <div className="grid grid-cols-2 gap-4">
          <button
            id="btn-birkman-false"
            onClick={() => handleSelectAnswer(false)}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-150 cursor-pointer shadow-xs active:scale-95 ${
              (activeTab === 'A' ? answerA?.agree === false : answerB?.agree === false)
                ? 'bg-rose-50 border-rose-400 text-rose-700 ring-2 ring-rose-500/10'
                : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono border ${
              (activeTab === 'A' ? answerA?.agree === false : answerB?.agree === false)
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-slate-100 text-slate-500 border-slate-200'
            }`}>
              F
            </div>
            <span className="text-xs font-bold mt-1.5">FALSE / NO</span>
          </button>

          <button
            id="btn-birkman-true"
            onClick={() => handleSelectAnswer(true)}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-150 cursor-pointer shadow-xs active:scale-95 ${
              (activeTab === 'A' ? answerA?.agree === true : answerB?.agree === true)
                ? 'bg-emerald-50 border-emerald-400 text-emerald-700 ring-2 ring-emerald-500/10'
                : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono border ${
              (activeTab === 'A' ? answerA?.agree === true : answerB?.agree === true)
                ? 'bg-emerald-500 text-white border-emerald-500'
                : 'bg-slate-100 text-slate-500 border-slate-200'
            }`}>
              T
            </div>
            <span className="text-xs font-bold mt-1.5">TRUE / YES</span>
          </button>
        </div>

      </div>

      {/* Control Actions Panel & Keyboard representation */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-slate-50 border border-slate-200/60 rounded-3xl p-5 gap-4">
        
        {/* Keyboard shortcut display helper */}
        <div className="flex flex-col gap-1.5 text-3xs font-mono text-slate-500">
          <div className="flex items-center gap-1.5">
            <Keyboard className="w-3.5 h-3.5 text-amber-600" />
            <span>KEYBOARD CONTROLS PERMITTED:</span>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            <span>• <strong>[A]</strong> / <strong>[B]</strong>: Switch Perspective Contexts</span>
            <span>• <strong>[←]</strong> / <strong>[→]</strong>: Submit False / True Answer</span>
          </div>
        </div>

        <button
          id="btn-birkman-next"
          onClick={handleNextStatement}
          disabled={!isStatementComplete}
          className={`w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold tracking-wide transition-all duration-200 ${
            isStatementComplete
              ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0'
              : 'bg-slate-200 text-slate-400 border border-slate-300/40 cursor-not-allowed'
          }`}
        >
          <Check className="w-4 h-4" />
          {currentIndex === totalCount - 1 ? 'FINALIZE ALL ANSWERS' : 'SAVE & NEXT STATEMENT'}
        </button>
      </div>

    </div>
  );
}
