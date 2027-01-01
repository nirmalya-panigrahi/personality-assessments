/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Download, RefreshCw, AlertTriangle } from 'lucide-react';
import { FullAssessmentReport, ScaleResult } from '../types';

interface ResultsDashboardProps {
  report: FullAssessmentReport;
  onRestart: () => void;
}

const ASSESSMENT_LABELS: Record<FullAssessmentReport['assessmentType'], string> = {
  HPI: 'Hogan Personality Inventory (HPI)',
  HDS: 'Hogan Development Survey (HDS)',
  MVPI: 'Motives, Values, Preferences Inventory (MVPI)',
  NEOPI: 'NEO-PI-3 (Big Five)',
  HEXACO: 'HEXACO-PI-R',
  SAVILLE: 'Saville Wave',
  PF16: '16PF Assessment',
  CPI: 'California Psychological Inventory (CPI)',
  OPQ32: 'OPQ32',
  BIRKMAN: 'Birkman Method',
  FACET5: 'Facet5',
  LUMINA: 'Lumina Spark',
  ENNEAGRAM: 'Enneagram',
  BELBIN: 'Belbin Team Roles',
  MBTI: 'MBTI Typology',
};

const LEVEL_TEXT_COLOR: Record<'Low' | 'Moderate' | 'High', string> = {
  Low: 'text-slate-600',
  Moderate: 'text-slate-800',
  High: 'text-teal-700',
};

const HDS_LEVEL_TEXT_COLOR: Record<'Low' | 'Moderate' | 'High', string> = {
  Low: 'text-teal-700',
  Moderate: 'text-amber-700',
  High: 'text-rose-700',
};

export default function ResultsDashboard({ report, onRestart }: ResultsDashboardProps) {
  const isHds = report.assessmentType === 'HDS';
  const isMbti = report.assessmentType === 'MBTI';
  const [selectedScale, setSelectedScale] = useState<ScaleResult | null>(report.scaleResults[0] || null);

  useEffect(() => {
    setSelectedScale(report.scaleResults[0] || null);
  }, [report]);

  const { performance } = report;

  const getLevelColor = (level: 'Low' | 'Moderate' | 'High') =>
    isHds ? HDS_LEVEL_TEXT_COLOR[level] : LEVEL_TEXT_COLOR[level];

  const getBarColor = (level: 'Low' | 'Moderate' | 'High') => {
    if (isHds) {
      if (level === 'High') return 'bg-rose-600';
      if (level === 'Moderate') return 'bg-amber-600';
      return 'bg-teal-600';
    }
    if (level === 'High') return 'bg-teal-700';
    if (level === 'Moderate') return 'bg-slate-600';
    return 'bg-slate-400';
  };

  // Reaction time trend across 10 equal chunks
  const chunkSize = Math.max(1, Math.floor(report.responses.length / 10));
  const chunkAverages: number[] = [];
  for (let i = 0; i < 10; i++) {
    const start = i * chunkSize;
    const end = Math.min(report.responses.length, (i + 1) * chunkSize);
    const chunk = report.responses.slice(start, end);
    const avg = chunk.length ? chunk.reduce((sum, r) => sum + r.latencyMs, 0) / chunk.length : 0;
    chunkAverages.push(avg);
  }

  const maxAvg = Math.max(...chunkAverages, 1500);
  const minAvg = Math.min(...chunkAverages, 300);
  const range = maxAvg - minAvg || 1;
  const chartWidth = 480;
  const chartHeight = 140;

  const points = chunkAverages.map((avg, idx) => ({
    x: (idx / 9) * chartWidth,
    y: chartHeight - ((avg - minAvg) / range) * (chartHeight - 24) - 12,
    val: avg,
  }));

  const svgPath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  const mbtiLetters = isMbti
    ? [
        { pair: 'E / I', scale: report.scaleResults[0], high: 'E', low: 'I', highLabel: 'Extraversion', lowLabel: 'Introversion' },
        { pair: 'S / N', scale: report.scaleResults[1], high: 'S', low: 'N', highLabel: 'Sensing', lowLabel: 'Intuition' },
        { pair: 'T / F', scale: report.scaleResults[2], high: 'T', low: 'F', highLabel: 'Thinking', lowLabel: 'Feeling' },
        { pair: 'J / P', scale: report.scaleResults[3], high: 'J', low: 'P', highLabel: 'Judging', lowLabel: 'Perceiving' },
      ].filter(d => d.scale)
    : [];

  const mbtiCode = isMbti
    ? mbtiLetters.map(d => (d.scale.percentage > 50 ? d.high : d.low)).join('')
    : '';

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(report, null, 2));
    const anchor = document.createElement('a');
    anchor.setAttribute('href', dataStr);
    anchor.setAttribute('download', `${report.assessmentType}_report_${Date.now()}.json`);
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <div id="results-dashboard-root" className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Summary Header */}
      <div
        id="results-hero-header"
        className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-start justify-between gap-6"
      >
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs font-mono text-slate-500">
            {ASSESSMENT_LABELS[report.assessmentType]}
            {isMbti && mbtiCode ? ` · ${mbtiCode}` : ''}
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            {report.careerArchetype}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {report.careerDescription}
          </p>
          {report.recommendedRoles.length > 0 && (
            <p className="text-xs text-slate-500 pt-1">
              <span className="font-medium text-slate-700">Related roles:</span>{' '}
              {report.recommendedRoles.join(', ')}
            </p>
          )}
        </div>

        <div className="md:border-l md:border-slate-200 md:pl-8 shrink-0 space-y-1">
          <div className="text-xs font-mono text-slate-500">Coherence</div>
          <div className="text-3xl font-mono font-semibold tabular-nums text-slate-900">
            {performance.decisionCoherence}%
          </div>
          <div className="text-xs text-slate-500 max-w-[180px] leading-snug">
            Consistency across paired validation items.
          </div>
        </div>
      </div>

      {/* MBTI four-letter breakdown grid */}
      {isMbti && mbtiLetters.length === 4 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {mbtiLetters.map(item => {
            const pct = item.scale.percentage;
            const leanHigh = pct > 50;
            const letter = leanHigh ? item.high : item.low;
            const label = leanHigh ? item.highLabel : item.lowLabel;
            const strength = leanHigh ? pct : 100 - pct;

            return (
              <div
                key={item.pair}
                className="bg-white border border-slate-200 rounded-lg p-4 space-y-2"
              >
                <div className="flex items-baseline justify-between text-xs font-mono text-slate-500">
                  <span>{item.pair}</span>
                  <span className="tabular-nums">{strength}%</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-mono font-semibold text-slate-900">{letter}</span>
                  <span className="text-sm text-slate-600">{label}</span>
                </div>
                <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-900"
                    style={{ width: `${strength}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Scale List & Detail Panel */}
      <div id="scales-analytics-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Scale rows */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-semibold text-slate-900">Scales</h2>
            <span className="text-xs text-slate-500">Select a row to inspect subscales</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
            {report.scaleResults.map(result => {
              const isSelected = selectedScale?.scale === result.scale;
              return (
                <button
                  key={result.scale}
                  type="button"
                  onClick={() => setSelectedScale(result)}
                  className={`w-full text-left p-4 space-y-2 transition-colors cursor-pointer ${
                    isSelected ? 'bg-slate-50' : 'bg-white hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className={`text-sm font-medium ${isSelected ? 'text-slate-900 font-semibold' : 'text-slate-800'}`}>
                      {result.scale}
                    </span>
                    <div className="flex items-baseline gap-3 text-xs font-mono tabular-nums shrink-0">
                      <span className="text-slate-400">
                        {result.rawScore}/{result.maxScore}
                      </span>
                      <span className={`font-medium ${getLevelColor(result.scoreLevel)}`}>
                        {result.scoreLevel} · {result.percentage}%
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${getBarColor(result.scoreLevel)}`}
                      style={{ width: `${result.percentage}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Scale Detail */}
        <div className="lg:col-span-5">
          {selectedScale ? (
            <div
              id="scale-detail-panel"
              className="bg-white border border-slate-200 rounded-lg p-6 lg:sticky lg:top-20 space-y-5"
            >
              <div className="space-y-1.5 border-b border-slate-100 pb-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-slate-900">{selectedScale.scale}</h3>
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {selectedScale.percentage}%
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedScale.description}
                </p>
              </div>

              {/* Subscales */}
              {selectedScale.hics.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-medium text-slate-500">Subscales</h4>
                  <div className="space-y-2.5">
                    {selectedScale.hics.map(hic => (
                      <div key={hic.name} className="space-y-1">
                        <div className="flex justify-between text-xs gap-2">
                          <span className="text-slate-800">{hic.name}</span>
                          <span className="font-mono text-slate-500 tabular-nums shrink-0">
                            {hic.score}/{hic.total} ({hic.percentage}%)
                          </span>
                        </div>
                        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${isHds ? 'bg-rose-600' : 'bg-slate-700'}`}
                            style={{ width: `${hic.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Strengths / Challenges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-medium text-slate-500">
                    {isHds ? 'Compensators' : 'Strengths'}
                  </h4>
                  <ul className="text-xs text-slate-700 space-y-1 leading-relaxed">
                    {selectedScale.strengths.map((s, idx) => (
                      <li key={idx}>· {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-medium text-slate-500">
                    {isHds ? 'Risk factors' : 'Watch-outs'}
                  </h4>
                  <ul className="text-xs text-slate-700 space-y-1 leading-relaxed">
                    {selectedScale.challenges.map((c, idx) => (
                      <li key={idx}>· {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-1">
                <h4 className="text-xs font-medium text-slate-500">Work context</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedScale.businessImpact}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-sm text-slate-500">
              Select a scale to view details.
            </div>
          )}
        </div>
      </div>

      {/* Response Timing Diagnostics */}
      <div
        id="cognitive-performance-diagnostics"
        className="bg-white border border-slate-200 rounded-lg p-6 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
          <h2 className="text-base font-semibold text-slate-900">Response timing</h2>
          <div className="text-xs font-mono text-slate-600">
            Careless risk:{' '}
            <span
              className={`font-semibold ${
                performance.carelessProbability === 'High'
                  ? 'text-rose-700'
                  : performance.carelessProbability === 'Moderate'
                  ? 'text-amber-700'
                  : 'text-teal-700'
              }`}
            >
              {performance.carelessProbability}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2 space-y-2">
            <div className="flex justify-between text-xs font-mono text-slate-500 tabular-nums">
              <span>Mean latency by decile</span>
              <span>Avg {performance.averageLatencyMs} ms</span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-md p-4 h-[170px] flex items-center">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
                <line x1="0" y1="20" x2={chartWidth} y2="20" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="70" x2={chartWidth} y2="70" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="120" x2={chartWidth} y2="120" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
                <path
                  d={svgPath}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {points.map((p, idx) => (
                  <g key={idx}>
                    <circle cx={p.x} cy={p.y} r="3.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
                    <title>{`Block ${idx + 1}: ${Math.round(p.val)} ms`}</title>
                  </g>
                ))}
              </svg>
            </div>

            <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
              <span>Item 1</span>
              <span>Midpoint</span>
              <span>Item {report.responses.length}</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Total duration</span>
              <span className="font-mono font-medium tabular-nums text-slate-900">
                {Math.floor(performance.totalDurationSeconds / 60)}m {performance.totalDurationSeconds % 60}s
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Fastest</span>
              <span className="font-mono font-medium tabular-nums text-slate-900">
                {performance.fastestResponseMs} ms
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Slowest</span>
              <span className="font-mono font-medium tabular-nums text-slate-900">
                {performance.slowestResponseMs} ms
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Latency slope</span>
              <span className="font-mono font-medium tabular-nums text-slate-900">
                {performance.fatigueSlopeMsPerItem > 0 ? '+' : ''}
                {performance.fatigueSlopeMsPerItem} ms/item
              </span>
            </div>
            <p className="pt-2.5 text-xs text-slate-500 leading-relaxed">
              {performance.fatigueSlopeMsPerItem > 0
                ? 'Responses slowed over time.'
                : 'Responses sped up over time.'}
            </p>
          </div>
        </div>

        {performance.patternedResponseWarning && (
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-md flex items-start gap-2.5 text-xs text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{performance.patternedResponseWarning}</p>
          </div>
        )}

        {/* Scale Hesitation Index */}
        {performance.hesitationScales.length > 0 && (
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="text-xs font-medium text-slate-500">Mean latency per scale</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {performance.hesitationScales.map((item, idx) => (
                <div
                  key={item.scale}
                  className="bg-slate-50 border border-slate-200/80 rounded-md px-3 py-2 space-y-0.5"
                >
                  <div className="text-[11px] text-slate-600 truncate">
                    {idx + 1}. {item.scale}
                  </div>
                  <div className="text-xs font-mono font-semibold tabular-nums text-slate-900">
                    {item.avgLatencyMs} ms
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div id="results-footer-actions" className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <button
          id="btn-restart-assessment"
          type="button"
          onClick={onRestart}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Choose another assessment
        </button>

        <button
          id="btn-export-hpi-report"
          type="button"
          onClick={handleExportJSON}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-slate-300 bg-white hover:border-slate-900 text-slate-800 rounded-lg text-sm font-medium transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Export JSON
        </button>
      </div>
    </div>
  );
}
