/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ArrowDown, Check } from 'lucide-react';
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
  onComplete,
}: CpiListTriageProps) {
  const [visibleCount, setVisibleCount] = useState(24);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastInteractionTimeRef = useRef<number>(performance.now());

  const responseMap = useMemo(() => {
    const map = new Map<number, UserResponse>();
    responses.forEach(r => map.set(r.statementId, r));
    return map;
  }, [responses]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      if (scrollHeight - scrollTop - clientHeight < 250 && visibleCount < statements.length) {
        setVisibleCount(prev => Math.min(prev + 20, statements.length));
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [visibleCount, statements.length]);

  const handleToggle = (statementId: number, agree: boolean) => {
    const now = performance.now();
    const latency = Math.round(now - lastInteractionTimeRef.current);
    lastInteractionTimeRef.current = now;
    onAnswer(statementId, agree, latency);
  };

  const firstUnansweredIndex = useMemo(
    () => statements.findIndex(s => !responseMap.has(s.id)),
    [statements, responseMap]
  );

  const handleJumpToUnanswered = () => {
    if (firstUnansweredIndex === -1) return;
    if (firstUnansweredIndex >= visibleCount) {
      setVisibleCount(Math.min(firstUnansweredIndex + 12, statements.length));
    }

    setTimeout(() => {
      const element = document.getElementById(`cpi-card-${statements[firstUnansweredIndex].id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('ring-2', 'ring-slate-900');
        setTimeout(() => element.classList.remove('ring-2', 'ring-slate-900'), 1200);
      }
    }, 80);
  };

  const totalCount = statements.length;
  const answeredCount = responses.length;
  const progressPercent = Math.round((answeredCount / totalCount) * 100);
  const isAllAnswered = answeredCount === totalCount;

  const visibleStatements = useMemo(
    () => statements.slice(0, visibleCount),
    [statements, visibleCount]
  );

  return (
    <div id="cpi-triage-root" className="w-full max-w-5xl mx-auto px-4">
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col h-[calc(100vh-148px)] min-h-[480px]">
        {/* Toolbar header */}
        <div
          id="cpi-progress-header"
          className="border-b border-slate-200 px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white"
        >
          <div className="space-y-1.5 flex-1">
            <div className="flex items-baseline justify-between sm:justify-start gap-3 text-xs font-mono tabular-nums">
              <span className="font-semibold text-slate-900">CPI</span>
              <span className="text-slate-500">
                {answeredCount} / {totalCount} ({progressPercent}%)
              </span>
            </div>
            <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-slate-900 transition-all duration-150"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isAllAnswered && firstUnansweredIndex !== -1 && (
              <button
                id="cpi-btn-jump-unanswered"
                type="button"
                onClick={handleJumpToUnanswered}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-900 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                Next unanswered
              </button>
            )}

            <button
              id="cpi-btn-submit"
              type="button"
              disabled={!isAllAnswered}
              onClick={() => isAllAnswered && onComplete(responses)}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                isAllAnswered
                  ? 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              Submit
            </button>
          </div>
        </div>

        {/* Scrollable statement list */}
        <div
          id="cpi-statements-viewport"
          ref={containerRef}
          className="flex-1 overflow-y-auto divide-y divide-slate-200"
        >
          {visibleStatements.map((statement, idx) => {
            const response = responseMap.get(statement.id);
            const isTrue = response?.agree === true;
            const isFalse = response?.agree === false;

            return (
              <div
                id={`cpi-card-${statement.id}`}
                key={statement.id}
                className={`px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                  response ? 'bg-slate-50/60' : 'bg-white'
                }`}
              >
                <div className="space-y-0.5 flex-1">
                  <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                    {idx + 1} · {statement.scale} · {statement.subscale}
                  </div>
                  <p className="text-sm text-slate-900 leading-relaxed">{statement.text}</p>
                </div>

                <div className="inline-flex items-center border border-slate-200 rounded-md p-0.5 bg-slate-100 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggle(statement.id, false)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                      isFalse
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    False
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggle(statement.id, true)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                      isTrue
                        ? 'bg-teal-700 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    True
                  </button>
                </div>
              </div>
            );
          })}

          {visibleCount < statements.length ? (
            <div className="py-6 text-center text-xs font-mono text-slate-500">
              Scroll to load more ({statements.length - visibleCount} remaining)
            </div>
          ) : (
            <div className="py-6 px-4 text-center text-xs text-slate-500">
              {isAllAnswered
                ? `All ${totalCount} items answered. Submit when ready.`
                : `All ${totalCount} items loaded. ${totalCount - answeredCount} unanswered.`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
