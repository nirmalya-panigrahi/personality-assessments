/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Clock, 
  TrendingUp, 
  Zap, 
  HelpCircle, 
  AlertTriangle, 
  Download, 
  RefreshCw,
  Sparkles,
  ChevronRight,
  BookOpen,
  Briefcase,
  Layers,
  Heart
} from 'lucide-react';
import { FullAssessmentReport, ScaleResult } from '../types';

interface ResultsDashboardProps {
  report: FullAssessmentReport;
  onRestart: () => void;
}

export default function ResultsDashboard({ report, onRestart }: ResultsDashboardProps) {
  const isHds = report.assessmentType === 'HDS';
  const [selectedScale, setSelectedScale] = useState<ScaleResult | null>(report.scaleResults[0] || null);

  // Keep selected scale in sync when report changes
  useEffect(() => {
    setSelectedScale(report.scaleResults[0] || null);
  }, [report]);

  const { performance } = report;

  // Helper for scale color coding
  const getScoreColor = (level: 'Low' | 'Moderate' | 'High') => {
    if (report.assessmentType === 'ENNEAGRAM') {
      switch (level) {
        case 'High': return 'text-violet-600 bg-violet-50/50 border-violet-200';
        case 'Moderate': return 'text-indigo-600 bg-indigo-50/50 border-indigo-200';
        case 'Low': return 'text-slate-600 bg-slate-50/50 border-slate-200';
      }
    }
    if (report.assessmentType === 'BELBIN') {
      switch (level) {
        case 'High': return 'text-amber-600 bg-amber-50/50 border-amber-200';
        case 'Moderate': return 'text-indigo-600 bg-indigo-50/50 border-indigo-200';
        case 'Low': return 'text-slate-600 bg-slate-50/50 border-slate-200';
      }
    }
    if (report.assessmentType === 'MBTI') {
      switch (level) {
        case 'High': return 'text-teal-600 bg-teal-50/50 border-teal-200';
        case 'Moderate': return 'text-indigo-600 bg-indigo-50/50 border-indigo-200';
        case 'Low': return 'text-slate-600 bg-slate-50/50 border-slate-200';
      }
    }
    if (report.assessmentType === 'LUMINA') {
      switch (level) {
        case 'High': return 'text-pink-600 bg-pink-50/50 border-pink-200';
        case 'Moderate': return 'text-indigo-600 bg-indigo-50/50 border-indigo-200';
        case 'Low': return 'text-teal-600 bg-teal-50/50 border-teal-200';
      }
    }
    if (isHds) {
      // For HDS derailers: High is crimson risk, Low is healthy calibration
      switch (level) {
        case 'High': return 'text-rose-600 bg-rose-50 border-rose-200';
        case 'Moderate': return 'text-amber-600 bg-amber-50 border-amber-200';
        case 'Low': return 'text-teal-600 bg-teal-50 border-teal-200';
      }
    } else {
      // For HPI strengths: High is teal competence, Low is potential growth area
      switch (level) {
        case 'High': return 'text-teal-600 bg-teal-50 border-teal-200';
        case 'Moderate': return 'text-blue-600 bg-blue-50 border-blue-200';
        case 'Low': return 'text-orange-600 bg-orange-50 border-orange-200';
      }
    }
  };

  const getScoreProgressColor = (level: 'Low' | 'Moderate' | 'High') => {
    if (report.assessmentType === 'ENNEAGRAM') {
      switch (level) {
        case 'High': return 'bg-violet-500';
        case 'Moderate': return 'bg-indigo-500';
        case 'Low': return 'bg-slate-400';
      }
    }
    if (report.assessmentType === 'BELBIN') {
      switch (level) {
        case 'High': return 'bg-amber-500';
        case 'Moderate': return 'bg-indigo-500';
        case 'Low': return 'bg-slate-400';
      }
    }
    if (report.assessmentType === 'MBTI') {
      switch (level) {
        case 'High': return 'bg-teal-500';
        case 'Moderate': return 'bg-indigo-500';
        case 'Low': return 'bg-slate-400';
      }
    }
    if (report.assessmentType === 'LUMINA') {
      switch (level) {
        case 'High': return 'bg-gradient-to-r from-teal-500 to-pink-500';
        case 'Moderate': return 'bg-indigo-500';
        case 'Low': return 'bg-teal-500';
      }
    }
    if (isHds) {
      switch (level) {
        case 'High': return 'bg-rose-500';
        case 'Moderate': return 'bg-amber-500';
        case 'Low': return 'bg-teal-500';
      }
    } else {
      switch (level) {
        case 'High': return 'bg-teal-500';
        case 'Moderate': return 'bg-blue-500';
        case 'Low': return 'bg-orange-500';
      }
    }
  };

  // Create SVG path points for the reaction-time trend line
  const chunkSize = Math.max(1, Math.floor(report.responses.length / 10));
  const chunkAverages: number[] = [];
  for (let i = 0; i < 10; i++) {
    const start = i * chunkSize;
    const end = Math.min(report.responses.length, (i + 1) * chunkSize);
    const chunk = report.responses.slice(start, end);
    const avg = chunk.length 
      ? chunk.reduce((sum, r) => sum + r.latencyMs, 0) / chunk.length
      : 0;
    chunkAverages.push(avg);
  }

  const maxAvg = Math.max(...chunkAverages, 2000);
  const minAvg = Math.min(...chunkAverages, 400);
  const range = maxAvg - minAvg || 1;

  // Map 10 chunk averages to chart coordinates (width=380, height=120)
  const chartWidth = 380;
  const chartHeight = 120;
  const points = chunkAverages.map((avg, idx) => {
    const x = (idx / 9) * chartWidth;
    const y = chartHeight - ((avg - minAvg) / range) * (chartHeight - 20) - 10;
    return { x, y, val: avg };
  });

  const svgPath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Download raw data
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${isHds ? 'HDS' : 'HPI'}_Assessment_Report_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div id="results-dashboard-root" class="w-full max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Hero Header */}
      <div 
        id="results-hero-header" 
        class={`bg-gradient-to-br rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 ${
          report.assessmentType === 'BELBIN'
            ? 'from-slate-900 via-slate-800 to-amber-950 border-r-4 border-amber-500'
            : report.assessmentType === 'MBTI'
            ? 'from-slate-900 via-slate-800 to-teal-950 border-r-4 border-teal-500'
            : report.assessmentType === 'ENNEAGRAM'
            ? 'from-slate-900 via-slate-800 to-violet-950 border-r-4 border-violet-500'
            : isHds 
            ? 'from-slate-900 via-slate-800 to-rose-950 border-r-4 border-rose-500' 
            : 'from-slate-900 via-slate-800 to-teal-950 border-r-4 border-teal-500'
        }`}
      >
        <div class="space-y-4 max-w-2xl text-center md:text-left">
          <div class={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono ${
            report.assessmentType === 'BELBIN'
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
              : report.assessmentType === 'MBTI'
              ? 'bg-teal-500/20 text-teal-300 border-teal-500/30'
              : report.assessmentType === 'ENNEAGRAM'
              ? 'bg-violet-500/20 text-violet-300 border-violet-500/30'
              : isHds 
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' 
              : 'bg-teal-500/20 text-teal-300 border-teal-500/30'
          }`}>
            <Sparkles class="w-3.5 h-3.5" />
            {report.assessmentType === 'BELBIN'
              ? "BELBIN TEAM ROLES ANALYSIS COMPLETED"
              : report.assessmentType === 'MBTI'
              ? "MBTI PERSONALITY TYPOLOGY COMPLETED"
              : report.assessmentType === 'ENNEAGRAM'
              ? "ENNEAGRAM CORPORATE DRIVERS COMPLETED"
              : isHds
              ? "HOGAN DEVELOPMENT SURVEY (HDS) COMPLETED"
              : "HOGAN PERSONALITY INVENTORY (HPI) COMPLETED"}
          </div>
          <h1 class="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
            {report.assessmentType === 'BELBIN'
              ? `Team Contribution: ${report.careerArchetype}`
              : report.assessmentType === 'MBTI'
              ? `Cognitive Archetype: ${report.careerArchetype}`
              : isHds
              ? `Derailer Profile: ${report.careerArchetype}`
              : `Career Profile: ${report.careerArchetype}`}
          </h1>
          <p class="text-slate-300 leading-relaxed text-sm sm:text-base">
            {report.careerDescription}
          </p>
          
          <div class="pt-2 flex flex-wrap justify-center md:justify-start gap-2">
            {report.recommendedRoles.map((role, idx) => (
              <span key={idx} class="text-xs bg-white/10 text-slate-200 px-3 py-1 rounded-md border border-white/5 font-medium">
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Summary Gauge */}
        <div class="flex flex-col items-center bg-white/5 border border-white/10 p-6 rounded-2xl w-full md:w-auto min-w-[240px] text-center">
          <div class={`text-5xl font-mono font-bold ${
            report.assessmentType === 'BELBIN' ? 'text-amber-400' :
            report.assessmentType === 'MBTI' ? 'text-teal-400' :
            report.assessmentType === 'ENNEAGRAM' ? 'text-violet-400' :
            isHds ? 'text-rose-400' : 'text-teal-400'
          }`}>
            {performance.decisionCoherence}%
          </div>
          <div class="text-xs font-mono text-slate-400 mt-1 uppercase tracking-wider">
            Decision Coherence
          </div>
          <div class="text-2xs text-slate-400 max-w-[200px] mt-2 leading-relaxed">
            High coherence indicates consistent and reliable self-reporting across similar validation items.
          </div>
        </div>
      </div>

      {/* Main Grid: left Scales List, right Detail panel */}
      <div id="scales-analytics-section" class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Scale Cards Grid - Span 7 */}
        <div class="lg:col-span-7 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-bold text-slate-800 font-sans tracking-tight">
              {report.assessmentType === 'BELBIN' ? "Belbin High-Performance Team Contributions" :
               report.assessmentType === 'MBTI' ? "MBTI Personality Preference Facets" :
               report.assessmentType === 'ENNEAGRAM' ? "Enneagram Subconscious Core Drivers" :
               isHds ? "HDS Stress-Induced Derailers" : "HPI Primary Everyday Traits"}
            </h2>
            <span class="text-xs font-mono text-slate-400">Click card for deep-dive analysis</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-1 gap-3.5">
            {report.scaleResults.map((result) => {
              const isSelected = selectedScale?.scale === result.scale;
              return (
                <div
                  key={result.scale}
                  onClick={() => setSelectedScale(result)}
                  class={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer bg-white ${
                    isSelected 
                      ? report.assessmentType === 'BELBIN'
                        ? 'border-amber-500 ring-1 ring-amber-500/20 shadow-md translate-x-1'
                        : report.assessmentType === 'MBTI'
                        ? 'border-teal-500 ring-1 ring-teal-500/20 shadow-md translate-x-1'
                        : report.assessmentType === 'ENNEAGRAM'
                        ? 'border-violet-500 ring-1 ring-violet-500/20 shadow-md translate-x-1'
                        : isHds 
                        ? 'border-rose-500 ring-1 ring-rose-500/20 shadow-md translate-x-1' 
                        : 'border-teal-500 ring-1 ring-teal-500/20 shadow-md translate-x-1' 
                      : 'border-slate-200/60 shadow-sm hover:border-slate-300 hover:shadow'
                  }`}
                >
                  <div class="flex justify-between items-start mb-2.5">
                    <div>
                      <h3 class="font-semibold text-slate-800 text-sm sm:text-base flex items-center gap-1.5">
                        {result.scale}
                        {isSelected && (
                          <div class={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            report.assessmentType === 'BELBIN' ? 'bg-amber-500' :
                            report.assessmentType === 'MBTI' ? 'bg-teal-500' :
                            report.assessmentType === 'ENNEAGRAM' ? 'bg-violet-500' :
                            isHds ? 'bg-rose-500' : 'bg-teal-500'
                          }`} />
                        )}
                      </h3>
                      <p class="text-xs text-slate-400 font-mono mt-0.5">SCORE: {result.rawScore} / {result.maxScore}</p>
                    </div>
                    <span class={`text-2xs font-bold font-mono px-2 py-0.5 rounded border uppercase ${getScoreColor(result.scoreLevel)}`}>
                      {result.scoreLevel} ({result.percentage}%)
                    </span>
                  </div>

                  {/* Micro horizontal meter */}
                  <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      class={`h-full transition-all duration-500 rounded-full ${getScoreProgressColor(result.scoreLevel)}`}
                      style={{ width: `${result.percentage}%` }}
                    />
                  </div>

                  {/* Preview indicators */}
                  <div class="flex flex-wrap gap-1 mt-3.5">
                    {result.strengths.slice(0, 2).map((str, idx) => (
                      <span key={idx} class="text-2xs bg-slate-50 text-slate-600 px-2 py-0.5 rounded-md border border-slate-100">
                        {isHds ? `✓ Capable: ${str}` : `✓ ${str}`}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Selected Scale Analysis Panel - Span 5 */}
        <div class="lg:col-span-5">
          {selectedScale ? (
            <div id="scale-detail-panel" class="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm sticky top-6 space-y-6">
              
              <div class="border-b border-slate-100 pb-4">
                <div class="flex items-center gap-2 mb-1">
                  <Award class={`w-5 h-5 ${
                    report.assessmentType === 'BELBIN' ? 'text-amber-600' :
                    report.assessmentType === 'MBTI' ? 'text-teal-600' :
                    report.assessmentType === 'ENNEAGRAM' ? 'text-violet-600' :
                    isHds ? 'text-rose-600' : 'text-teal-600'
                  }`} />
                  <span class="text-2xs font-mono font-bold tracking-widest text-slate-400 uppercase">
                    {report.assessmentType === 'BELBIN' ? "Team Behavior Assessment" :
                     report.assessmentType === 'MBTI' ? "Cognitive Preference Style" :
                     report.assessmentType === 'ENNEAGRAM' ? "Subconscious Core Driver Profile" :
                     isHds ? "Vulnerability Assessment" : "Primary Trait Profile"}
                  </span>
                </div>
                <h3 class="text-xl font-bold text-slate-800">{selectedScale.scale}</h3>
                <p class="text-xs text-slate-500 mt-1 font-medium leading-relaxed">
                  {selectedScale.description}
                </p>
              </div>

              {/* Subscale Homogeneous Item Composites (HICs) */}
              <div class="space-y-3.5">
                <h4 class="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Subscale Matrix Breakdown</h4>
                
                <div class="space-y-3">
                  {selectedScale.hics.map((hic) => (
                    <div key={hic.name} class="bg-slate-50/50 border border-slate-100 rounded-xl p-3 space-y-1.5">
                      <div class="flex justify-between items-center text-xs">
                        <span class="font-medium text-slate-700">{hic.name}</span>
                        <span class="font-mono text-slate-400">{hic.score}/{hic.total} ({hic.percentage}%)</span>
                      </div>
                      <div class="w-full h-1.5 bg-slate-200/50 rounded-full overflow-hidden">
                        <div 
                          class={`h-full rounded-full ${
                            report.assessmentType === 'BELBIN' ? 'bg-amber-500' :
                            report.assessmentType === 'MBTI' ? 'bg-teal-500' :
                            report.assessmentType === 'ENNEAGRAM' ? 'bg-violet-500' :
                            isHds ? 'bg-rose-500' : 'bg-slate-700'
                          }`}
                          style={{ width: `${hic.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths & Challenges lists */}
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-2">
                  <span class={`text-2xs font-mono font-bold tracking-wider block uppercase ${isHds ? 'text-teal-600' : 'text-teal-600'}`}>
                    {isHds ? "Compensators" : "Strengths"}
                  </span>
                  <ul class="text-xs text-slate-600 space-y-1.5">
                    {selectedScale.strengths.map((s, idx) => (
                      <li key={idx} class="flex items-start gap-1">
                        <span class="text-teal-500 select-none">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div class="space-y-2">
                  <span class={`text-2xs font-mono font-bold tracking-wider block uppercase ${isHds ? 'text-rose-600' : 'text-orange-600'}`}>
                    {isHds ? "Stress Risk" : "Challenges"}
                  </span>
                  <ul class="text-xs text-slate-600 space-y-1.5">
                    {selectedScale.challenges.map((c, idx) => (
                      <li key={idx} class="flex items-start gap-1">
                        <span class={`select-none ${isHds ? 'text-rose-400' : 'text-orange-400'}`}>•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Business Impact block */}
              <div class={`rounded-2xl p-4 space-y-1.5 border ${
                report.assessmentType === 'BELBIN' ? 'bg-amber-50/40 border-amber-100' :
                report.assessmentType === 'MBTI' ? 'bg-teal-50/40 border-teal-100' :
                report.assessmentType === 'ENNEAGRAM' ? 'bg-violet-50/40 border-violet-100' :
                isHds ? 'bg-rose-50/40 border-rose-100' : 'bg-teal-50/40 border-teal-100'
              }`}>
                <span class={`text-2xs font-mono font-bold uppercase tracking-widest block ${
                  report.assessmentType === 'BELBIN' ? 'text-amber-700' :
                  report.assessmentType === 'MBTI' ? 'text-teal-700' :
                  report.assessmentType === 'ENNEAGRAM' ? 'text-violet-700' :
                  isHds ? 'text-rose-700' : 'text-teal-700'
                }`}>
                  Business & Corporate Impact
                </span>
                <p class="text-xs text-slate-600 leading-relaxed font-serif italic">
                  "{selectedScale.businessImpact}"
                </p>
              </div>

            </div>
          ) : (
            <div class="bg-white border border-slate-200/80 rounded-3xl p-8 text-center text-slate-400">
              Select a scale on the left to review subscales and developmental analysis.
            </div>
          )}
        </div>

      </div>

      {/* Cognitive Performance Diagnostics Section */}
      <div id="cognitive-performance-diagnostics" class="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div class="border-b border-slate-100 pb-4 mb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <div class="flex items-center gap-2">
              <Zap class="w-5 h-5 text-orange-500 animate-pulse" />
              <span class="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">Organizational Integrity Panel</span>
            </div>
            <h2 class="text-xl font-bold text-slate-800 font-sans mt-0.5">Answering Profile & Timing Integrity</h2>
          </div>
          
          <div class="flex items-center gap-3">
            <div class="text-right">
              <span class="text-2xs font-mono text-slate-400 block">CARELESS RESPONDING RISK</span>
              <span class={`text-xs font-bold font-mono px-2 py-0.5 rounded border ${
                performance.carelessProbability === 'High' ? 'text-rose-600 bg-rose-50 border-rose-200' :
                performance.carelessProbability === 'Moderate' ? 'text-amber-600 bg-amber-50 border-amber-200' :
                'text-teal-600 bg-teal-50 border-teal-200'
              }`}>
                {performance.carelessProbability} RISK
              </span>
            </div>
          </div>
        </div>

        {/* Diagnostic Metrics Grid */}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Reaction-Time Line Chart - Column 1 & 2 */}
          <div class="md:col-span-2 space-y-4">
            <div class="flex justify-between items-center text-xs font-mono text-slate-400">
              <span>REACTION TIME TREND (10 EQUAL ASSESSMENT BLOCKS)</span>
              <span>Avg: {performance.averageLatencyMs}ms</span>
            </div>

            {/* SVG line chart */}
            <div class="bg-slate-50 rounded-2xl border border-slate-100 p-4 h-[160px] flex items-center justify-center relative overflow-hidden">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} class="w-full h-full overflow-visible">
                {/* Grid lines */}
                <line x1="0" y1="20" x2={chartWidth} y2="20" stroke="#f1f5f9" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="0" y1="60" x2={chartWidth} y2="60" stroke="#f1f5f9" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="0" y1="100" x2={chartWidth} y2="100" stroke="#f1f5f9" strokeWidth="2" strokeDasharray="4 4" />

                {/* Main line path */}
                <path
                  d={svgPath}
                  fill="none"
                  stroke={`url(#chart-grad-${isHds ? 'hds' : 'hpi'})`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Point dots */}
                {points.map((p, idx) => (
                  <g key={idx} class="group/point">
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="4"
                      class={`fill-white stroke-2 hover:r-6 cursor-crosshair transition-all ${
                        isHds ? 'stroke-rose-500' : 'stroke-orange-500'
                      }`}
                    />
                    <title>{Math.round(p.val)} ms</title>
                  </g>
                ))}

                {/* Chart gradients */}
                <defs>
                  <linearGradient id="chart-grad-hpi" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#14b8a6" />
                  </linearGradient>
                  <linearGradient id="chart-grad-hds" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div class="flex justify-between text-2xs font-mono text-slate-400 px-1">
              <span>START (ITEM 1)</span>
              <span>MIDPOINT</span>
              <span>END (ITEM {report.responses.length})</span>
            </div>
          </div>

          {/* Performance stats - Column 3 */}
          <div class="space-y-4">
            <h4 class="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Metric Diagnostics</h4>
            
            <div class="space-y-3.5">
              
              <div class="flex items-center justify-between border-b border-slate-100 pb-2">
                <span class="text-xs text-slate-500 font-medium">Total Duration:</span>
                <span class="text-sm font-semibold font-mono text-slate-800">
                  {Math.floor(performance.totalDurationSeconds / 60)}m {performance.totalDurationSeconds % 60}s
                </span>
              </div>

              <div class="flex items-center justify-between border-b border-slate-100 pb-2">
                <span class="text-xs text-slate-500 font-medium">Fastest Swipe:</span>
                <span class="text-sm font-semibold font-mono text-slate-800">{performance.fastestResponseMs} ms</span>
              </div>

              <div class="flex items-center justify-between border-b border-slate-100 pb-2">
                <span class="text-xs text-slate-500 font-medium">Slowest Swipe:</span>
                <span class="text-sm font-semibold font-mono text-slate-800">{performance.slowestResponseMs} ms</span>
              </div>

              <div class="flex items-center justify-between border-b border-slate-100 pb-2">
                <span class="text-xs text-slate-500 font-medium">Fatigue Slope:</span>
                <span class={`text-sm font-semibold font-mono ${performance.fatigueSlopeMsPerItem > 0 ? 'text-amber-600' : 'text-teal-600'}`}>
                  {performance.fatigueSlopeMsPerItem > 0 ? '+' : ''}{performance.fatigueSlopeMsPerItem} ms/item
                </span>
              </div>

              <div class="text-2xs text-slate-400 leading-relaxed">
                {performance.fatigueSlopeMsPerItem > 0 
                  ? "A positive fatigue slope indicates a normal cognitive slowdown as content volumes increase, showing deliberate processing." 
                  : "A negative slope indicates a velocity rush, meaning answering speed increased towards the final segments."
                }
              </div>

            </div>
          </div>

        </div>

        {performance.patternedResponseWarning && (
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200/80 rounded-2xl flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-amber-800 font-sans">Behavioral Pattern Alert</h4>
              <p className="text-xs text-amber-700 leading-relaxed font-sans">
                {performance.patternedResponseWarning}
              </p>
            </div>
          </div>
        )}

        {/* Trait Hesitation Ranker */}
        <div class="mt-8 pt-6 border-t border-slate-100 space-y-4">
          <div>
            <h4 class="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">Scale Hesitation Index</h4>
            <p class="text-2xs text-slate-400 leading-relaxed">
              We measure latency per scale. Highest hesitation suggests heavy subconscious reflection, personal conflict, or deliberate calibration for social desirability.
            </p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
            {performance.hesitationScales.map((item, idx) => (
              <div key={item.scale} class="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center relative overflow-hidden">
                <div class="absolute top-1 left-1.5 text-3xs font-bold font-mono text-slate-300">#{idx + 1}</div>
                <div class="text-2xs font-bold text-slate-700 truncate mt-1 leading-tight">{item.scale}</div>
                <div class={`text-xs font-mono font-semibold mt-1 ${isHds ? 'text-rose-500' : 'text-teal-600'}`}>
                  {item.avgLatencyMs} ms
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Global Action buttons */}
      <div id="results-footer-actions" class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          id="btn-restart-assessment"
          onClick={onRestart}
          class="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-medium shadow-md hover:bg-slate-800 transition cursor-pointer w-full sm:w-auto justify-center"
        >
          <RefreshCw class="w-4 h-4" />
          Choose Different Assessment
        </button>

        <button
          id="btn-export-hpi-report"
          onClick={handleExportJSON}
          class="flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition cursor-pointer w-full sm:w-auto justify-center"
        >
          <Download class="w-4 h-4" />
          Export Report (.JSON)
        </button>
      </div>

    </div>
  );
}
