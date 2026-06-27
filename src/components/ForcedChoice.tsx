/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Compass, ArrowUp, ArrowDown, HelpCircle, AlertCircle, Check, ThumbsUp, ThumbsDown, ShieldCheck, Plus, Minus, Coins } from 'lucide-react';
import { HpiStatement } from '../types';

interface ForcedChoiceProps {
  // Mode 1: Saville ranking tiebreaker
  tiedItems?: HpiStatement[];
  initialRatings?: Record<number, number>;
  onComplete?: (rankedItemIds: number[]) => void;

  // Mode 2 & 3: OPQ32 / Belbin Forced Choice / Point Pool
  allocationMode?: 'ranking' | 'ipsative_most_least' | 'point_pool';
  opqGroup?: {
    id: number;
    statements: Array<{
      id: number;
      text: string;
      scale: string;
      subscale: string;
    }>;
  };
  currentIndex?: number;
  totalCount?: number;
  onAnswerOpqGroup?: (mostId: number, leastId: number, latencyMs: number) => void;

  // Mode 3 specifics
  belbinSet?: Array<{
    id: number;
    text: string;
    scale: string;
    subscale: string;
  }>;
  onAnswerBelbinSet?: (allocations: Record<number, number>, latencyMs: number) => void;
  poolSize?: number;
}

export default function ForcedChoice({
  tiedItems = [],
  initialRatings = {},
  onComplete,
  allocationMode = 'ranking',
  opqGroup,
  currentIndex = 0,
  totalCount = 0,
  onAnswerOpqGroup,
  belbinSet = [],
  onAnswerBelbinSet,
  poolSize = 10,
}: ForcedChoiceProps) {
  // ==========================================
  // Mode 1 State & Handlers: Saville ranking
  // ==========================================
  const [rankingItems, setRankingItems] = useState<HpiStatement[]>([]);

  useEffect(() => {
    if (allocationMode === 'ranking' && tiedItems.length > 0) {
      setRankingItems([...tiedItems]);
    }
  }, [tiedItems, allocationMode]);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newItems = [...rankingItems];
    const temp = newItems[index];
    newItems[index] = newItems[index - 1];
    newItems[index - 1] = temp;
    setRankingItems(newItems);
  };

  const moveDown = (index: number) => {
    if (index === rankingItems.length - 1) return;
    const newItems = [...rankingItems];
    const temp = newItems[index];
    newItems[index] = newItems[index + 1];
    newItems[index + 1] = temp;
    setRankingItems(newItems);
  };

  const handleRankingSubmit = () => {
    if (onComplete) {
      onComplete(rankingItems.map(item => item.id));
    }
  };

  // ==========================================
  // Mode 2 State & Handlers: OPQ32 Ipsative Most/Least
  // ==========================================
  const [mostSelectedId, setMostSelectedId] = useState<number | null>(null);
  const [leastSelectedId, setLeastSelectedId] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<number>(Date.now());

  // Reset choices on group change
  useEffect(() => {
    if (allocationMode === 'ipsative_most_least') {
      setMostSelectedId(null);
      setLeastSelectedId(null);
      setStartTime(Date.now());
    }
  }, [opqGroup, allocationMode]);

  const handleSelectMost = (id: number) => {
    if (mostSelectedId === id) {
      setMostSelectedId(null);
    } else {
      setMostSelectedId(id);
      // Cross-checker: if it was least, unselect least
      if (leastSelectedId === id) {
        setLeastSelectedId(null);
      }
    }
  };

  const handleSelectLeast = (id: number) => {
    if (leastSelectedId === id) {
      setLeastSelectedId(null);
    } else {
      setLeastSelectedId(id);
      // Cross-checker: if it was most, unselect most
      if (mostSelectedId === id) {
        setMostSelectedId(null);
      }
    }
  };

  const handleOpqSubmit = () => {
    if (mostSelectedId !== null && leastSelectedId !== null && onAnswerOpqGroup) {
      const latencyMs = Date.now() - startTime;
      onAnswerOpqGroup(mostSelectedId, leastSelectedId, latencyMs);
    }
  };

  // ==========================================
  // Mode 3 State & Handlers: Belbin Point Pool
  // ==========================================
  const [allocations, setAllocations] = useState<Record<number, number>>({});
  const [belbinStartTime, setBelbinStartTime] = useState<number>(Date.now());

  // Reset allocations on set change
  useEffect(() => {
    if (allocationMode === 'point_pool' && belbinSet.length > 0) {
      const initialAllocations: Record<number, number> = {};
      belbinSet.forEach(s => {
        initialAllocations[s.id] = 0;
      });
      setAllocations(initialAllocations);
      setBelbinStartTime(Date.now());
    }
  }, [belbinSet, allocationMode]);

  const allocatedSum = Object.values(allocations).reduce<number>((sum, val) => sum + (val as number), 0);
  const remainingPoints = poolSize - allocatedSum;

  const handleIncrement = (statementId: number) => {
    if (remainingPoints > 0) {
      setAllocations(prev => ({
        ...prev,
        [statementId]: (prev[statementId] || 0) + 1
      }));
    }
  };

  const handleDecrement = (statementId: number) => {
    if ((allocations[statementId] || 0) > 0) {
      setAllocations(prev => ({
        ...prev,
        [statementId]: prev[statementId] - 1
      }));
    }
  };

  const handleBelbinSubmit = () => {
    if (allocatedSum === poolSize && onAnswerBelbinSet) {
      const latencyMs = Date.now() - belbinStartTime;
      onAnswerBelbinSet(allocations, latencyMs);
    }
  };

  // ==========================================
  // Render Belbin Point Pool Mode UI
  // ==========================================
  if (allocationMode === 'point_pool') {
    const isBelbinValid = allocatedSum === poolSize;
    const progressPercent = Math.round((currentIndex / totalCount) * 100);

    return (
      <div id="belbin-point-pool-container" className="w-full max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Header and Progress tracking */}
        <div className="bg-gradient-to-br from-violet-600 to-indigo-850 text-white rounded-3xl p-6 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div className="flex items-center gap-2.5">
              <Compass className="w-6 h-6 animate-spin-slow text-violet-250" />
              <div>
                <h2 className="text-base sm:text-lg font-bold tracking-tight">
                  Belbin Team Roles Contribution Matrix
                </h2>
                <p className="text-3xs text-violet-150 font-mono">
                  TEAM ROLE COOPERATIVE PROFILING • POINT POOL MODE
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-3xs font-mono font-bold px-2 py-1 bg-white/10 rounded-lg text-white">
                SET {currentIndex + 1} OF {totalCount}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-4xs font-mono text-violet-200">
              <span>COMPLETION STATUS</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-violet-950/40 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <p className="text-2xs sm:text-xs text-violet-100 leading-relaxed max-w-3xl font-sans">
            Please read the 8 contribution statements below and distribute your <strong>{poolSize} points</strong> pool across them based on how well each describes your typical workplace behavior. You can allocate all points to one statement, or split them across multiple statements, but the total sum <strong>must be exactly {poolSize}</strong>.
          </p>
        </div>

        {/* Real-time point pool allocation banner */}
        <div className={`p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between shadow-xs ${
          isBelbinValid 
            ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
            : remainingPoints < 0 
            ? 'bg-rose-50 border-rose-200 text-rose-800'
            : 'bg-amber-50 border-amber-200 text-amber-800'
        }`}>
          <div className="flex items-center gap-3">
            <Coins className={`w-5 h-5 ${isBelbinValid ? 'text-emerald-500' : 'text-amber-500'}`} />
            <div>
              <p className="text-xs font-bold font-sans">
                {isBelbinValid 
                  ? "All 10 points allocated! You are ready to save and continue." 
                  : `Please distribute ${remainingPoints} remaining point${remainingPoints !== 1 ? 's' : ''} from your pool.`
                }
              </p>
              <p className="text-3xs font-mono opacity-80 mt-0.5">
                ALLOCATED: {allocatedSum} / {poolSize} PTS • REMAINING: {remainingPoints} PTS
              </p>
            </div>
          </div>
          <div className="font-mono text-xs font-bold bg-white/80 px-3 py-1 rounded-lg border border-current shadow-3xs shrink-0">
            {remainingPoints} PTS LEFT
          </div>
        </div>

        {/* Contribution Cards */}
        <div className="space-y-3">
          {belbinSet.map((statement, idx) => {
            const letter = String.fromCharCode(65 + idx); // A, B, C...
            const currentPoints = allocations[statement.id] || 0;

            return (
              <motion.div
                key={statement.id}
                layout
                id={`belbin-card-${statement.id}`}
                className={`flex items-center justify-between p-4 bg-white border rounded-2xl shadow-2xs transition-all duration-200 ${
                  currentPoints > 0 
                    ? 'border-2 border-violet-500 bg-violet-50/10 shadow-sm' 
                    : 'border-slate-200/80 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-4 mr-4">
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs font-mono shrink-0 ${
                    currentPoints > 0 
                      ? 'bg-violet-600 text-white shadow-inner' 
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {letter}
                  </span>
                  
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-sm text-slate-800 font-sans font-medium leading-relaxed">
                      "{statement.text}"
                    </p>
                    <span className="text-4xs font-mono text-slate-400 uppercase tracking-wider block font-bold">
                      {statement.subscale}
                    </span>
                  </div>
                </div>

                {/* Token Stepper Component */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    id={`btn-belbin-dec-${statement.id}`}
                    onClick={() => handleDecrement(statement.id)}
                    disabled={currentPoints === 0}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center border cursor-pointer transition ${
                      currentPoints === 0
                        ? 'border-slate-100 text-slate-300 bg-slate-50/50 cursor-not-allowed'
                        : 'border-slate-200 hover:border-violet-350 hover:text-violet-600 hover:bg-violet-50 bg-white text-slate-600 active:scale-95'
                    }`}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>

                  <span className={`w-10 h-8 flex items-center justify-center font-mono font-bold text-sm rounded-lg border text-center ${
                    currentPoints > 0 
                      ? 'bg-violet-100/50 text-violet-700 border-violet-200 font-extrabold ring-2 ring-violet-500/10' 
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}>
                    {currentPoints}
                  </span>

                  <button
                    id={`btn-belbin-inc-${statement.id}`}
                    onClick={() => handleIncrement(statement.id)}
                    disabled={remainingPoints === 0}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center border cursor-pointer transition ${
                      remainingPoints === 0
                        ? 'border-slate-100 text-slate-300 bg-slate-50/50 cursor-not-allowed'
                        : 'border-slate-200 hover:border-violet-350 hover:text-violet-600 hover:bg-violet-50 bg-white text-slate-600 active:scale-95'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Actions / Submit Validation Lock */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50 border border-slate-200/60 rounded-3xl p-5 gap-4 shadow-3xs">
          <div className="flex items-center gap-2.5 text-3xs text-slate-500 font-mono max-w-lg">
            <ShieldCheck className={`w-4 h-4 shrink-0 ${isBelbinValid ? 'text-emerald-500' : 'text-slate-400'}`} />
            <span>
              {isBelbinValid 
                ? "Total validation lock bypassed. Point configuration is perfectly valid." 
                : `Points allocated: ${allocatedSum}/${poolSize}. You must allocate exactly ${poolSize} points to unlock submission.`}
            </span>
          </div>
          
          <button
            id="btn-belbin-next"
            onClick={handleBelbinSubmit}
            disabled={!isBelbinValid}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold tracking-wide transition-all duration-200 ${
              isBelbinValid
                ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0'
                : 'bg-slate-200 text-slate-400 border border-slate-300/40 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            {currentIndex === totalCount - 1 ? 'FINALIZE ASSESSMENTS' : 'SAVE & NEXT SET'}
          </button>
        </div>
      </div>
    );
  }

  // Render Ranking Mode UI
  if (allocationMode === 'ranking') {
    return (
      <div id="forced-choice-container" className="w-full max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Information Header explaining the psychological tiebreaker */}
        <div id="fc-info-header" className="bg-gradient-to-br from-violet-600 to-indigo-700 text-white rounded-2xl p-6 shadow-md space-y-3">
          <div className="flex items-center gap-2.5">
            <Compass className="w-6 h-6 animate-spin-slow text-violet-200" />
            <h2 className="text-lg sm:text-xl font-bold font-sans tracking-tight">
              Saville Wave Stage 2: Ipsative Choice Tiebreaker
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-violet-100 leading-relaxed font-sans">
            You rated the following professional styles and motives with identical maximum ratings of <strong>{Object.values(initialRatings)[0]}/5</strong>. 
            To establish a highly precise workplace profile, please rank these statements in order of your absolute preference.
          </p>
          <div className="flex items-start gap-2 bg-white/10 rounded-xl p-3 text-2xs text-violet-150 border border-white/10">
            <HelpCircle className="w-4 h-4 text-violet-200 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>How to Rank:</strong> Use the <span className="underline">Up</span> and <span className="underline">Down</span> arrows on each card to shift its position. Put your <strong>most preferred</strong> styles at the top (Rank 1) and your <strong>least preferred</strong> at the bottom.
            </p>
          </div>
        </div>

        {/* Priority-ranking card block */}
        <div id="fc-ranking-block" className="space-y-3">
          <div className="flex justify-between items-center text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase px-1">
            <span>PRIORITY ORDER (RANK 1 IS HIGHEST)</span>
            <span>{rankingItems.length} ITEMS TIED</span>
          </div>

          <div className="space-y-3">
            {rankingItems.map((item, index) => {
              const ratingValue = initialRatings[item.id] || 5;
              const isFirst = index === 0;
              const isLast = index === rankingItems.length - 1;

              return (
                <motion.div
                  key={item.id}
                  layout
                  id={`fc-card-${item.id}`}
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  className={`flex items-center justify-between p-4 sm:p-5 bg-white border rounded-2xl shadow-sm transition-all duration-200 ${
                    isFirst 
                      ? 'border-l-4 border-l-violet-500 border-slate-200/80' 
                      : 'border-slate-200/60'
                  }`}
                >
                  <div className="flex items-center gap-4 shrink-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold font-mono text-sm shrink-0 shadow-inner ${
                      isFirst 
                        ? 'bg-violet-150 text-violet-700 ring-2 ring-violet-500/20' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {index + 1}
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-4xs font-mono font-bold px-1.5 py-0.5 bg-violet-50 text-violet-600 rounded border border-violet-100 uppercase tracking-widest">
                          {item.scale}
                        </span>
                        <span className="text-4xs font-mono text-slate-400 uppercase">
                          {item.subscale}
                        </span>
                        <span className="text-4xs font-mono text-slate-300">
                          • Initial Rating: {ratingValue}/5
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 font-sans font-medium leading-relaxed">
                        "{item.text}"
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-1.5 ml-4 shrink-0">
                    <button
                      onClick={() => moveUp(index)}
                      disabled={isFirst}
                      title="Move Up"
                      className={`p-2 rounded-lg border flex items-center justify-center cursor-pointer transition ${
                        isFirst
                          ? 'border-slate-100 text-slate-300 cursor-not-allowed bg-slate-50/50'
                          : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50 hover:text-slate-900 shadow-2xs active:scale-95'
                      }`}
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => moveDown(index)}
                      disabled={isLast}
                      title="Move Down"
                      className={`p-2 rounded-lg border flex items-center justify-center cursor-pointer transition ${
                        isLast
                          ? 'border-slate-100 text-slate-300 cursor-not-allowed bg-slate-50/50'
                          : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50 hover:text-slate-900 shadow-2xs active:scale-95'
                      }`}
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div id="fc-action-row" className="flex flex-col sm:flex-row justify-between items-center bg-slate-50 border border-slate-200/60 rounded-2xl p-4 gap-4">
          <div className="flex items-center gap-2 text-3xs text-slate-500 font-mono">
            <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Ranks will finalize your profile calibration. Double-check before submitting.</span>
          </div>
          <button
            onClick={handleRankingSubmit}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl text-xs tracking-wide cursor-pointer transition-all duration-200 hover:-translate-y-0.5 shadow-sm active:translate-y-0"
          >
            <Check className="w-4 h-4" />
            FINALIZE PROFILE RANKINGS
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // Render OPQ32 Ipsative Most/Least Mode
  // ==========================================
  const progressPercent = Math.round(((currentIndex) / totalCount) * 100);
  const isButtonActive = mostSelectedId !== null && leastSelectedId !== null;

  return (
    <div id="opq-forced-choice-container" className="w-full max-w-4xl mx-auto px-4 py-6 space-y-6">
      
      {/* Header and Progress tracking */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white rounded-3xl p-6 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div className="flex items-center gap-2.5">
            <Compass className="w-6 h-6 animate-spin-slow text-indigo-200" />
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                OPQ32 (SHL Style) Forced Choice Matrix
              </h2>
              <p className="text-3xs text-indigo-150 font-mono">
                OCCUPATIONAL PERSONALITY PROFILING • IPSATIVE MODE
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-3xs font-mono font-bold px-2 py-1 bg-white/10 rounded-lg text-white">
              GROUP {currentIndex + 1} OF {totalCount}
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-4xs font-mono text-indigo-250">
            <span>COMPLETION STATUS</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full h-1.5 bg-indigo-950/40 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-400 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <p className="text-2xs sm:text-xs text-indigo-100 leading-relaxed max-w-3xl font-sans">
          In each card container, examine the 4 distinct professional behaviors. You <strong>must select exactly one</strong> behavior that is <strong>Most Like You</strong> (Green Thumbs-Up) and <strong>exactly one</strong> that is <strong>Least Like You</strong> (Red Thumbs-Down).
        </p>
      </div>

      {/* Quad-card tracking layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {opqGroup?.statements.map((statement, idx) => {
          const letter = String.fromCharCode(65 + idx); // A, B, C, D
          const isMost = mostSelectedId === statement.id;
          const isLeast = leastSelectedId === statement.id;

          return (
            <motion.div
              key={statement.id}
              id={`opq-card-${statement.id}`}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.15 }}
              className={`border rounded-2xl p-5 flex flex-col justify-between space-y-4 bg-white shadow-xs transition-all duration-200 ${
                isMost
                  ? 'border-2 border-emerald-500 shadow-sm bg-emerald-50/20 ring-2 ring-emerald-500/10'
                  : isLeast
                  ? 'border-2 border-rose-400 shadow-sm bg-rose-50/20 ring-2 ring-rose-500/10'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs font-mono ${
                      isMost 
                        ? 'bg-emerald-500 text-white' 
                        : isLeast 
                        ? 'bg-rose-500 text-white' 
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {letter}
                    </span>
                    <span className="text-4xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                      {statement.scale}
                    </span>
                  </div>
                  
                  {isMost && (
                    <span className="inline-flex items-center gap-1 text-4xs font-mono font-bold text-emerald-600 bg-emerald-100/60 px-1.5 py-0.5 rounded-md">
                      <ThumbsUp className="w-2.5 h-2.5 fill-emerald-500 text-emerald-600" /> MOST LIKE ME
                    </span>
                  )}
                  {isLeast && (
                    <span className="inline-flex items-center gap-1 text-4xs font-mono font-bold text-rose-600 bg-rose-100/60 px-1.5 py-0.5 rounded-md">
                      <ThumbsDown className="w-2.5 h-2.5 fill-rose-500 text-rose-600" /> LEAST LIKE ME
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-800 font-sans font-semibold leading-relaxed">
                  "{statement.text}"
                </p>
              </div>

              {/* Selection State Cross-checker Toggles */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                <button
                  id={`btn-opq-most-${statement.id}`}
                  onClick={() => handleSelectMost(statement.id)}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-3xs font-bold font-mono tracking-wider cursor-pointer border transition-all duration-150 ${
                    isMost
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-inner'
                      : 'bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 border-slate-200'
                  }`}
                >
                  <ThumbsUp className="w-3 h-3" />
                  MOST
                </button>
                <button
                  id={`btn-opq-least-${statement.id}`}
                  onClick={() => handleSelectLeast(statement.id)}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-3xs font-bold font-mono tracking-wider cursor-pointer border transition-all duration-150 ${
                    isLeast
                      ? 'bg-rose-600 text-white border-rose-600 shadow-inner'
                      : 'bg-slate-50 hover:bg-rose-50 hover:text-rose-700 text-slate-600 border-slate-200'
                  }`}
                >
                  <ThumbsDown className="w-3 h-3" />
                  LEAST
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Control Actions / Next Group Button Controller */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50 border border-slate-200/60 rounded-3xl p-5 gap-4 shadow-3xs">
        <div className="flex items-center gap-2.5 text-3xs text-slate-500 font-mono max-w-lg">
          <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
          <span>
            {isButtonActive 
              ? "All constraints verified. You can now save choice and advance to next block." 
              : "Cross-checker: You must designate exactly one behavior as MOST and another as LEAST."}
          </span>
        </div>
        
        <button
          id="btn-opq-next"
          onClick={handleOpqSubmit}
          disabled={!isButtonActive}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold tracking-wide transition-all duration-200 ${
            isButtonActive
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md cursor-pointer hover:-translate-y-0.5 active:translate-y-0'
              : 'bg-slate-200 text-slate-400 border border-slate-300/40 cursor-not-allowed'
          }`}
        >
          <Check className="w-4 h-4" />
          {currentIndex === totalCount - 1 ? 'FINALIZE ASSESSMENTS' : 'SAVE & NEXT GROUP'}
        </button>
      </div>

    </div>
  );
}
