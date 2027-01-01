/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, Check, Plus, Minus } from 'lucide-react';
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

  // Mode 3 specifics (Belbin)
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
  // Mode 1: Saville ranking
  const [rankingItems, setRankingItems] = useState<HpiStatement[]>([]);

  useEffect(() => {
    if (allocationMode === 'ranking' && tiedItems.length > 0) {
      setRankingItems([...tiedItems]);
    }
  }, [tiedItems, allocationMode]);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const next = [...rankingItems];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    setRankingItems(next);
  };

  const moveDown = (index: number) => {
    if (index === rankingItems.length - 1) return;
    const next = [...rankingItems];
    [next[index], next[index + 1]] = [next[index + 1], next[index]];
    setRankingItems(next);
  };

  const handleRankingSubmit = () => {
    if (onComplete) onComplete(rankingItems.map(item => item.id));
  };

  // Mode 2: OPQ32 most/least
  const [mostSelectedId, setMostSelectedId] = useState<number | null>(null);
  const [leastSelectedId, setLeastSelectedId] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<number>(Date.now());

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
      if (leastSelectedId === id) setLeastSelectedId(null);
    }
  };

  const handleSelectLeast = (id: number) => {
    if (leastSelectedId === id) {
      setLeastSelectedId(null);
    } else {
      setLeastSelectedId(id);
      if (mostSelectedId === id) setMostSelectedId(null);
    }
  };

  const handleOpqSubmit = () => {
    if (mostSelectedId !== null && leastSelectedId !== null && onAnswerOpqGroup) {
      onAnswerOpqGroup(mostSelectedId, leastSelectedId, Date.now() - startTime);
    }
  };

  // Mode 3: Belbin point pool
  const [allocations, setAllocations] = useState<Record<number, number>>({});
  const [belbinStartTime, setBelbinStartTime] = useState<number>(Date.now());

  useEffect(() => {
    if (allocationMode === 'point_pool' && belbinSet.length > 0) {
      const initial: Record<number, number> = {};
      belbinSet.forEach(s => {
        initial[s.id] = 0;
      });
      setAllocations(initial);
      setBelbinStartTime(Date.now());
    }
  }, [belbinSet, allocationMode]);

  const allocatedSum = Object.values(allocations).reduce<number>((sum, val) => sum + (val as number), 0);
  const remainingPoints = poolSize - allocatedSum;

  const handleIncrement = (statementId: number) => {
    if (remainingPoints > 0) {
      setAllocations(prev => ({ ...prev, [statementId]: (prev[statementId] || 0) + 1 }));
    }
  };

  const handleDecrement = (statementId: number) => {
    if ((allocations[statementId] || 0) > 0) {
      setAllocations(prev => ({ ...prev, [statementId]: prev[statementId] - 1 }));
    }
  };

  const handleBelbinSubmit = () => {
    if (allocatedSum === poolSize && onAnswerBelbinSet) {
      onAnswerBelbinSet(allocations, Date.now() - belbinStartTime);
    }
  };

  // ==========================================
  // Mode 3 UI: Belbin Point Pool
  // ==========================================
  if (allocationMode === 'point_pool') {
    const isBelbinValid = allocatedSum === poolSize;
    const progressPercent = Math.round((currentIndex / totalCount) * 100);

    return (
      <div id="belbin-point-pool-container" className="w-full max-w-3xl mx-auto px-4 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-baseline text-xs font-mono text-slate-600 tabular-nums">
            <span className="font-medium text-slate-900">Belbin Team Roles</span>
            <span>
              Set {currentIndex + 1} / {totalCount} ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-1 bg-slate-200 overflow-hidden rounded-full">
            <div
              className="h-full bg-slate-900 transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-sm text-slate-600 pt-2">
            Distribute {poolSize} points across the 8 statements to reflect how you work in a team.
          </p>
        </div>

        {/* Point pool status row */}
        <div
          className={`px-4 py-3 rounded-lg border text-xs font-mono flex items-center justify-between tabular-nums ${
            isBelbinValid
              ? 'bg-teal-50 border-teal-200 text-teal-900'
              : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          <span>
            {isBelbinValid
              ? `Ready: ${allocatedSum} / ${poolSize} points allocated`
              : `Remaining: ${remainingPoints} of ${poolSize} points`}
          </span>
          <span className="font-semibold">
            {allocatedSum} / {poolSize}
          </span>
        </div>

        {/* Statements list */}
        <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
          {belbinSet.map((statement, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const currentPoints = allocations[statement.id] || 0;

            return (
              <div
                key={statement.id}
                id={`belbin-card-${statement.id}`}
                className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  currentPoints > 0 ? 'bg-slate-50/70' : 'bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono text-slate-400 pt-0.5 w-4 shrink-0">
                    {letter}
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-sm text-slate-900 leading-relaxed">{statement.text}</p>
                    <p className="text-xs font-mono text-slate-400">{statement.subscale}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                  <button
                    id={`btn-belbin-dec-${statement.id}`}
                    type="button"
                    aria-label={`Decrease points for statement ${letter}`}
                    onClick={() => handleDecrement(statement.id)}
                    disabled={currentPoints === 0}
                    className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors ${
                      currentPoints === 0
                        ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                        : 'border-slate-300 text-slate-700 hover:border-slate-900 hover:text-slate-900 bg-white cursor-pointer'
                    }`}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>

                  <span className="w-9 h-9 flex items-center justify-center font-mono text-sm font-semibold tabular-nums text-slate-900">
                    {currentPoints}
                  </span>

                  <button
                    id={`btn-belbin-inc-${statement.id}`}
                    type="button"
                    aria-label={`Increase points for statement ${letter}`}
                    onClick={() => handleIncrement(statement.id)}
                    disabled={remainingPoints === 0}
                    className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors ${
                      remainingPoints === 0
                        ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                        : 'border-slate-300 text-slate-700 hover:border-slate-900 hover:text-slate-900 bg-white cursor-pointer'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {isBelbinValid
              ? 'Allocation complete.'
              : `Allocate ${remainingPoints} more point${remainingPoints === 1 ? '' : 's'} to continue.`}
          </span>

          <button
            id="btn-belbin-next"
            type="button"
            onClick={handleBelbinSubmit}
            disabled={!isBelbinValid}
            className={`w-full sm:w-auto px-5 py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
              isBelbinValid
                ? 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            {currentIndex === totalCount - 1 ? 'Finish assessment' : 'Next set'}
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // Mode 1 UI: Saville Ranking Tiebreaker
  // ==========================================
  if (allocationMode === 'ranking') {
    return (
      <div id="forced-choice-container" className="w-full max-w-3xl mx-auto px-4 space-y-6">
        <div id="fc-info-header" className="space-y-1.5 border-b border-slate-200 pb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Saville Wave tiebreaker
          </h2>
          <p className="text-sm text-slate-600">
            These statements received the same rating ({Object.values(initialRatings)[0]}/5). Order them from most preferred (1) to least preferred.
          </p>
        </div>

        <div id="fc-ranking-block" className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
          {rankingItems.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === rankingItems.length - 1;
            const ratingValue = initialRatings[item.id] || 5;

            return (
              <div
                key={item.id}
                id={`fc-card-${item.id}`}
                className="p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 text-sm font-mono font-semibold tabular-nums text-slate-900 pt-0.5 shrink-0">
                    {index + 1}.
                  </span>
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-slate-500 flex flex-wrap gap-2">
                      <span>{item.scale}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.subscale}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Initial {ratingValue}/5</span>
                    </div>
                    <p className="text-sm text-slate-900 leading-relaxed">{item.text}</p>
                  </div>
                </div>

                <div className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveUp(index)}
                    disabled={isFirst}
                    aria-label="Move up"
                    className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors ${
                      isFirst
                        ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                        : 'border-slate-300 text-slate-700 hover:border-slate-900 hover:text-slate-900 bg-white cursor-pointer'
                    }`}
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDown(index)}
                    disabled={isLast}
                    aria-label="Move down"
                    className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors ${
                      isLast
                        ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                        : 'border-slate-300 text-slate-700 hover:border-slate-900 hover:text-slate-900 bg-white cursor-pointer'
                    }`}
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div id="fc-action-row" className="flex justify-end">
          <button
            type="button"
            onClick={handleRankingSubmit}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Check className="w-4 h-4" />
            Submit ranking
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // Mode 2 UI: OPQ32 Ipsative Most / Least
  // ==========================================
  const progressPercent = Math.round((currentIndex / totalCount) * 100);
  const isButtonActive = mostSelectedId !== null && leastSelectedId !== null;

  return (
    <div id="opq-forced-choice-container" className="w-full max-w-3xl mx-auto px-4 space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between items-baseline text-xs font-mono text-slate-600 tabular-nums">
          <span className="font-medium text-slate-900">OPQ32</span>
          <span>
            Block {currentIndex + 1} / {totalCount} ({progressPercent}%)
          </span>
        </div>
        <div className="w-full h-1 bg-slate-200 overflow-hidden rounded-full">
          <div
            className="h-full bg-slate-900 transition-all duration-150"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-sm text-slate-600 pt-2">
          Select one statement as most like you and one as least like you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {opqGroup?.statements.map((statement, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const isMost = mostSelectedId === statement.id;
          const isLeast = leastSelectedId === statement.id;

          return (
            <div
              key={statement.id}
              id={`opq-card-${statement.id}`}
              className={`bg-white border rounded-lg p-4 flex flex-col justify-between gap-4 ${
                isMost
                  ? 'border-teal-700'
                  : isLeast
                  ? 'border-rose-700'
                  : 'border-slate-200'
              }`}
            >
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-500 flex items-center justify-between gap-2">
                  <span>
                    {letter} · {statement.scale}
                  </span>
                  {isMost && <span className="text-teal-700 font-semibold">Most</span>}
                  {isLeast && <span className="text-rose-700 font-semibold">Least</span>}
                </div>
                <p className="text-sm text-slate-900 leading-relaxed">{statement.text}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                <button
                  id={`btn-opq-most-${statement.id}`}
                  type="button"
                  onClick={() => handleSelectMost(statement.id)}
                  className={`py-2 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    isMost
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-teal-700'
                  }`}
                >
                  Most
                </button>
                <button
                  id={`btn-opq-least-${statement.id}`}
                  type="button"
                  onClick={() => handleSelectLeast(statement.id)}
                  className={`py-2 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    isLeast
                      ? 'bg-rose-700 text-white border-rose-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-rose-700'
                  }`}
                >
                  Least
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <span className="text-xs font-mono text-slate-500">
          {isButtonActive ? 'Ready to continue.' : 'Select both one Most and one Least statement.'}
        </span>

        <button
          id="btn-opq-next"
          type="button"
          onClick={handleOpqSubmit}
          disabled={!isButtonActive}
          className={`w-full sm:w-auto px-5 py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
            isButtonActive
              ? 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <Check className="w-4 h-4" />
          {currentIndex === totalCount - 1 ? 'Finish assessment' : 'Next block'}
        </button>
      </div>
    </div>
  );
}
