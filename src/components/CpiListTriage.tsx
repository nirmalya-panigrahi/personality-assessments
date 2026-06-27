/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Scroll, ShieldAlert, Zap, ArrowDown, Award, Send } from 'lucide-react';
import { HpiStatement, UserResponse } from '../types';

interface CpiListTriageProps {
  statements: HpiStatement[];
  responses: UserResponse[];
  onAnswer: (statementId: number, agree: boolean, latencyMs: number) => void;
  onComplete: (completedResponses: UserResponse[]) => void;
}

export default function CpiListTriage({
  statements,
  responses,
  onAnswer,
  onComplete
}: CpiListTriageProps) {
  // Infinite scroll tracking
  const [visibleCount, setVisibleCount] = useState(24);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Create a map of responses for fast lookup
  const responseMap = useMemo(() => {
    const map = new Map<number, UserResponse>();
    responses.forEach(r => map.set(r.statementId, r));
    return map;
  }, [responses]);

  // Track timestamps of last interactions to compute individual item latency
  const lastInteractionTimeRef = useRef<number>(performance.now());

  // Listen for scroll events to trigger infinite loading
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      
      // If we are within 250px of the bottom, load more
      if (scrollHeight - scrollTop - clientHeight < 250) {
        if (visibleCount < statements.length) {
          setVisibleCount(prev => Math.min(prev + 20, statements.length));
        }
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [visibleCount, statements.length]);

  // Keyboard support for scrolling or general help
  const handleToggle = (statementId: number, agree: boolean) => {
    const now = performance.now();
    const latency = Math.round(now - lastInteractionTimeRef.current);
    lastInteractionTimeRef.current = now;
    
    onAnswer(statementId, agree, latency);
  };

  // Find first unanswered item index to allow quick jumping
  const firstUnansweredIndex = useMemo(() => {
    return statements.findIndex(s => !responseMap.has(s.id));
  }, [statements, responseMap]);

  // Jump and expand visible count to show the unanswered item
  const handleJumpToUnanswered = () => {
    if (firstUnansweredIndex === -1) return;
    if (firstUnansweredIndex >= visibleCount) {
      setVisibleCount(Math.min(firstUnansweredIndex + 12, statements.length));
    }
    
    setTimeout(() => {
      const element = document.getElementById(`cpi-card-${statements[firstUnansweredIndex].id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Pulse background of the card to focus
        element.classList.add('ring-2', 'ring-indigo-500/80');
        setTimeout(() => {
          element.classList.remove('ring-2', 'ring-indigo-500/80');
        }, 1500);
      }
    }, 100);
  };

  // Completion calculation
  const totalCount = statements.length;
  const answeredCount = responses.length;
  const progressPercent = Math.round((answeredCount / totalCount) * 100);
  const isAllAnswered = answeredCount === totalCount;

  const handleSubmit = () => {
    if (isAllAnswered) {
      onComplete(responses);
    }
  };

  // Get current chunk of visible statements
  const visibleStatements = useMemo(() => {
    return statements.slice(0, visibleCount);
  }, [statements, visibleCount]);

  return (
    <div id="cpi-triage-root" className="flex flex-col h-[calc(100vh-140px)] min-h-[500px] w-full max-w-5xl mx-auto px-4 py-2 bg-slate-50 rounded-3xl border border-slate-200/60 overflow-hidden shadow-xl">
      
      {/* Dynamic Header Progress Tracker */}
      <div id="cpi-progress-header" className="bg-white border-b border-slate-200/80 p-4 sm:p-5 rounded-t-3xl shadow-sm z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-3xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded border border-indigo-100 uppercase tracking-widest">
              <Award className="w-3 h-3 text-indigo-500" />
              California Psychological Inventory (CPI)
            </span>
            <span className="text-2xs font-mono text-slate-400">
              {answeredCount} of {totalCount} completed ({progressPercent}%)
            </span>
          </div>
          
          <div className="w-full flex items-center gap-3">
            <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/40">
              <motion.div 
                className="h-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600"
                initial={{ width: `${progressPercent}%` }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>

        {/* Header Action Row */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {!isAllAnswered && firstUnansweredIndex !== -1 && (
            <button
              id="cpi-btn-jump-unanswered"
              onClick={handleJumpToUnanswered}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-2xs font-mono font-bold text-slate-600 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-100 rounded-xl transition cursor-pointer"
            >
              <ArrowDown className="w-3.5 h-3.5" />
              NEXT UNANSWERED
            </button>
          )}

          <button
            id="cpi-btn-submit"
            disabled={!isAllAnswered}
            onClick={handleSubmit}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold font-sans text-xs transition-all duration-300 shadow-sm ${
              isAllAnswered 
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow transform hover:-translate-y-0.5' 
                : 'bg-slate-200 text-slate-400 border border-slate-300/40 cursor-not-allowed'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            SUBMIT CPI PROFILE
          </button>
        </div>
      </div>

      {/* Main Multi-Column Infinite Scroll Viewport */}
      <div 
        id="cpi-statements-viewport" 
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence initial={false}>
            {visibleStatements.map((statement, idx) => {
              const response = responseMap.get(statement.id);
              const isAnswered = response !== undefined;
              const isTrue = isAnswered && response.agree === true;
              const isFalse = isAnswered && response.agree === false;

              return (
                <motion.div
                  id={`cpi-card-${statement.id}`}
                  key={statement.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min((idx % 12) * 0.03, 0.4) }}
                  className={`bg-white border rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 group shadow-sm ${
                    isAnswered 
                      ? 'border-indigo-100 shadow-indigo-50/10 bg-gradient-to-br from-white to-indigo-50/5' 
                      : 'border-slate-200/70 hover:border-slate-300 hover:shadow'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Card scale tags & numbering */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                        #{idx + 1} • {statement.scale}
                      </span>
                      <span className="text-[9px] font-mono font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                        {statement.subscale}
                      </span>
                    </div>

                    {/* Statement Text */}
                    <p className="text-sm text-slate-800 font-medium font-serif leading-relaxed">
                      "{statement.text}"
                    </p>
                  </div>

                  {/* Inline True/False toggle switches */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-400">
                      {isAnswered ? (
                        <span className="flex items-center gap-1.5 text-indigo-600 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Logged
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-amber-500 font-semibold">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Unanswered
                        </span>
                      )}
                    </span>

                    {/* Satisfying toggle control bar */}
                    <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/40">
                      {/* False Button */}
                      <button
                        onClick={() => handleToggle(statement.id, false)}
                        className={`px-3 py-1.5 rounded-lg text-2xs font-bold transition-all duration-150 cursor-pointer ${
                          isFalse 
                            ? 'bg-rose-500 text-white shadow-sm' 
                            : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/60'
                        }`}
                      >
                        FALSE
                      </button>

                      <div className="h-4 w-px bg-slate-200 mx-1" />

                      {/* True Button */}
                      <button
                        onClick={() => handleToggle(statement.id, true)}
                        className={`px-3 py-1.5 rounded-lg text-2xs font-bold transition-all duration-150 cursor-pointer ${
                          isTrue 
                            ? 'bg-emerald-500 text-white shadow-sm' 
                            : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/60'
                        }`}
                      >
                        TRUE
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Loading indicator at the bottom for scroll */}
        {visibleCount < statements.length && (
          <div className="w-full flex justify-center py-8 mt-4">
            <div className="flex flex-col items-center gap-2 text-slate-400 font-mono text-xs">
              <Zap className="w-5 h-5 text-indigo-400 animate-bounce" />
              <span>Scroll to stream remaining items ({statements.length - visibleCount} left)</span>
            </div>
          </div>
        )}

        {/* Locked Submit Card at the very bottom when scroll ends */}
        {visibleCount >= statements.length && (
          <div className="w-full mt-8 py-10 border-t border-dashed border-slate-200 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Scroll className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h4 className="text-sm font-bold text-slate-800">End of CPI Matrix Statements</h4>
              <p className="text-2xs text-slate-500 leading-relaxed">
                All {totalCount} social interaction and leadership potential items have been loaded successfully. Ensure all switches are fully populated.
              </p>
            </div>
            {!isAllAnswered && (
              <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl max-w-xs flex gap-2 text-left">
                <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-[10px] text-amber-700 leading-normal font-medium">
                  You have skipped {totalCount - answeredCount} items. Click the <strong>Next Unanswered</strong> button in the header to navigate and answer them.
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
