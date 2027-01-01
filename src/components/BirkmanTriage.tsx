/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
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

  const answerA = allResponses.find(r => r.statementId === statement.id && r.birkmanContext === 'A');
  const answerB = allResponses.find(r => r.statementId === statement.id && r.birkmanContext === 'B');

  useEffect(() => {
    setStartTimeA(Date.now());
    setStartTimeB(Date.now());
    setActiveTab('A');
  }, [statement.id]);

  useEffect(() => {
    if (activeTab === 'A') setStartTimeA(Date.now());
    else setStartTimeB(Date.now());
  }, [activeTab]);

  const handleSelectAnswer = (agree: boolean) => {
    const latency = Date.now() - (activeTab === 'A' ? startTimeA : startTimeB);
    onAnswer(statement.id, activeTab, agree, latency);
    if (activeTab === 'A' && !answerB) {
      setTimeout(() => setActiveTab('B'), 120);
    }
  };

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

  const progressPercent = Math.round((currentIndex / totalCount) * 100);
  const isStatementComplete = !!answerA && !!answerB;
  const activeAnswer = activeTab === 'A' ? answerA : answerB;

  return (
    <div id="birkman-triage-root" className="w-full max-w-2xl mx-auto px-4 space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between items-baseline text-xs font-mono text-slate-600 tabular-nums">
          <span className="font-medium text-slate-900">Birkman Method</span>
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
        <p className="text-sm text-slate-600 pt-2">
          Answer both perspectives before moving to the next item.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-6">
        {/* Perspective tabs */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-md">
          <button
            id="tab-birkman-context-a"
            type="button"
            onClick={() => setActiveTab('A')}
            className={`py-2 px-3 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'A'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            A: How I act {answerA ? '· Done' : ''}
          </button>
          <button
            id="tab-birkman-context-b"
            type="button"
            onClick={() => setActiveTab('B')}
            className={`py-2 px-3 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'B'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            B: What I expect {answerB ? '· Done' : ''}
          </button>
        </div>

        {/* Statement */}
        <div className="min-h-[140px] flex flex-col justify-between gap-4 py-2">
          <div className="text-xs font-mono text-slate-500 flex flex-wrap gap-2">
            <span>{statement.scale}</span>
            <span aria-hidden="true">·</span>
            <span>{statement.dimension}</span>
          </div>

          <p className="text-lg sm:text-xl font-medium text-slate-900 leading-snug">
            {activeTab === 'A' ? statement.contextA : statement.contextB}
          </p>

          <div className="text-xs font-mono text-slate-400">
            A: {answerA ? (answerA.agree ? 'True' : 'False') : 'Pending'} · B:{' '}
            {answerB ? (answerB.agree ? 'True' : 'False') : 'Pending'}
          </div>
        </div>

        {/* True / False buttons */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
          <button
            id="btn-birkman-false"
            type="button"
            onClick={() => handleSelectAnswer(false)}
            className={`min-h-[44px] py-2.5 px-4 rounded-md border text-sm font-medium transition-colors cursor-pointer ${
              activeAnswer?.agree === false
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-900 border-slate-300 hover:border-slate-900'
            }`}
          >
            False
          </button>

          <button
            id="btn-birkman-true"
            type="button"
            onClick={() => handleSelectAnswer(true)}
            className={`min-h-[44px] py-2.5 px-4 rounded-md border text-sm font-medium transition-colors cursor-pointer ${
              activeAnswer?.agree === true
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white text-slate-900 border-slate-300 hover:border-teal-700'
            }`}
          >
            True
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <span className="text-xs font-mono text-slate-500">
          Keyboard: A/B switch view · Left/Right arrow answer
        </span>

        <button
          id="btn-birkman-next"
          type="button"
          onClick={onComplete}
          disabled={!isStatementComplete}
          className={`w-full sm:w-auto px-5 py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
            isStatementComplete
              ? 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <Check className="w-4 h-4" />
          {currentIndex === totalCount - 1 ? 'Finish assessment' : 'Next item'}
        </button>
      </div>
    </div>
  );
}
