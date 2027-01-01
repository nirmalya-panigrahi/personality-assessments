/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { HPI_STATEMENTS } from '../statements';
import { HDS_STATEMENTS } from '../hdsStatements';
import { MVPI_STATEMENTS } from '../mvpiStatements';
import { NEO_STATEMENTS } from '../neoStatements';
import { HEXACO_STATEMENTS } from '../hexacoStatements';
import { SAVILLE_STATEMENTS } from '../savilleStatements';
import { PF16_STATEMENTS } from '../pf16Statements';
import { CPI_STATEMENTS } from '../cpiStatements';
import { OPQ_STATEMENTS } from '../opqStatements';
import { BIRKMAN_STATEMENTS } from '../birkmanStatements';
import { FACET5_STATEMENTS } from '../facet5Statements';
import { LUMINA_STATEMENTS } from '../luminaStatements';
import { ENNEAGRAM_STATEMENTS } from '../enneagramStatements';
import { BELBIN_STATEMENTS } from '../belbinStatements';
import { MBTI_STATEMENTS } from '../mbtiStatements';
import { HpiScale, HdsScale, MvpiScale, UserResponse } from '../types';
import type { AssessmentType } from '../App';

interface TestResult {
  name: string;
  passed: boolean;
  message: string;
}

interface SelfTestSuiteProps {
  onSimulateComplete: (mockResponses: UserResponse[], assessmentType: AssessmentType) => void;
}

export default function SelfTestSuite({ onSimulateComplete }: SelfTestSuiteProps) {
  const [results, setResults] = useState<TestResult[]>([]);

  const runAllTests = () => {
    const checks: TestResult[] = [];

    const checkCount = (name: string, actual: number, expected: number) => {
      checks.push({
        name,
        passed: actual === expected,
        message: actual === expected ? `${actual} items` : `Expected ${expected}, got ${actual}`,
      });
    };

    checkCount('HPI items', HPI_STATEMENTS.length, 200);
    checkCount('HDS items', HDS_STATEMENTS.length, 168);
    checkCount('MVPI items', MVPI_STATEMENTS.length, 80);

    const neoFacets = new Set(NEO_STATEMENTS.map(s => s.subscale));
    const neoBalanced = neoFacets.size === 30 && Array.from(neoFacets).every(f => NEO_STATEMENTS.filter(s => s.subscale === f).length === 8);
    checks.push({ name: 'NEO-PI-3 facets', passed: neoBalanced, message: `${neoFacets.size} facets, ${NEO_STATEMENTS.length} items` });

    const hexacoScales = new Set(HEXACO_STATEMENTS.map(s => s.scale));
    const hexacoBalanced = hexacoScales.size === 6 && Array.from(hexacoScales).every(sc => HEXACO_STATEMENTS.filter(s => s.scale === sc).length === 8);
    checks.push({ name: 'HEXACO scales', passed: hexacoBalanced, message: `${hexacoScales.size} scales, ${HEXACO_STATEMENTS.length} items` });

    const savilleScales = new Set(SAVILLE_STATEMENTS.map(s => s.scale));
    checks.push({ name: 'Saville Wave clusters', passed: savilleScales.size === 4 && SAVILLE_STATEMENTS.length === 16, message: `${savilleScales.size} clusters, ${SAVILLE_STATEMENTS.length} items` });

    checkCount('16PF items', PF16_STATEMENTS.length, 16);

    const cpiScales = new Set(CPI_STATEMENTS.map(s => s.scale));
    checks.push({ name: 'CPI scales', passed: cpiScales.size === 20 && CPI_STATEMENTS.length === 260, message: `${cpiScales.size} scales, ${CPI_STATEMENTS.length} items` });

    const opqValid = OPQ_STATEMENTS.length === 8 && OPQ_STATEMENTS.every(g => g.statements.length === 4);
    checks.push({ name: 'OPQ32 blocks', passed: opqValid, message: `${OPQ_STATEMENTS.length} blocks x 4 statements` });

    checkCount('Birkman items', BIRKMAN_STATEMENTS.length, 10);
    checkCount('Facet5 items', FACET5_STATEMENTS.length, 8);
    checkCount('Lumina Spark items', LUMINA_STATEMENTS.length, 8);
    checkCount('Enneagram items', ENNEAGRAM_STATEMENTS.length, 18);

    const belbinSets = new Set(BELBIN_STATEMENTS.map(s => s.setId));
    checks.push({ name: 'Belbin sets', passed: belbinSets.size === 3 && BELBIN_STATEMENTS.length === 24, message: `${belbinSets.size} sets, ${BELBIN_STATEMENTS.length} statements` });

    const mbtiScales = new Set(MBTI_STATEMENTS.map(s => s.scale));
    checks.push({ name: 'MBTI domains', passed: mbtiScales.size === 4 && MBTI_STATEMENTS.length === 16, message: `${mbtiScales.size} domains, ${MBTI_STATEMENTS.length} items` });

    setResults(checks);
  };

  const simulateBinary = (
    items: { id: number; scale: string }[],
    type: AssessmentType,
    extraScale?: string
  ) => {
    const mock: UserResponse[] = items.map((s, idx) => ({
      statementId: s.id,
      agree: Math.random() > 0.45,
      latencyMs: Math.round(750 + Math.random() * 1100 + (idx / items.length) * 350 + (s.scale === extraScale ? 400 : 0)),
      timestamp: Date.now(),
    }));
    onSimulateComplete(mock, type);
  };

  const simulateLikert = (
    items: { id: number; scale?: string }[],
    type: AssessmentType,
    steps: number,
    straightLine = false
  ) => {
    const mock: UserResponse[] = items.map(s => {
      const val = straightLine && s.id >= 5001 && s.id <= 5008 ? 5 : Math.floor(Math.random() * steps) + 1;
      return {
        statementId: s.id,
        agree: val >= Math.ceil(steps / 2),
        likertValue: val,
        latencyMs: Math.round(800 + Math.random() * 1000),
        timestamp: Date.now(),
      };
    });
    if (type === 'SAVILLE') {
      const maxVal = Math.max(...mock.map(r => r.likertValue || 0));
      mock.filter(r => r.likertValue === maxVal).forEach((r, i) => {
        r.ipsativeRank = i + 1;
      });
    }
    onSimulateComplete(mock, type);
  };

  const simulateOpq = () => {
    const mock: UserResponse[] = OPQ_STATEMENTS.map(group => {
      const ids = group.statements.map(s => s.id).sort(() => Math.random() - 0.5);
      return {
        statementId: 9500 + group.id,
        opqMostId: ids[0],
        opqLeastId: ids[1],
        latencyMs: Math.round(1800 + Math.random() * 1500),
        timestamp: Date.now(),
      };
    });
    onSimulateComplete(mock, 'OPQ32');
  };

  const simulateBirkman = () => {
    const mock: UserResponse[] = [];
    BIRKMAN_STATEMENTS.forEach(s => {
      mock.push({ statementId: s.id, birkmanContext: 'A', agree: Math.random() > 0.45, latencyMs: Math.round(900 + Math.random() * 800), timestamp: Date.now() });
      mock.push({ statementId: s.id, birkmanContext: 'B', agree: Math.random() > 0.45, latencyMs: Math.round(900 + Math.random() * 800), timestamp: Date.now() });
    });
    onSimulateComplete(mock, 'BIRKMAN');
  };

  const simulateFacet5 = () => {
    const mock: UserResponse[] = FACET5_STATEMENTS.map(s => ({
      statementId: s.id,
      facet5Value: Math.round(15 + Math.random() * 70),
      latencyMs: Math.round(900 + Math.random() * 1200),
      timestamp: Date.now(),
    }));
    onSimulateComplete(mock, 'FACET5');
  };

  const simulateLumina = () => {
    const mock: UserResponse[] = LUMINA_STATEMENTS.map(s => ({
      statementId: s.id,
      luminaLeftValue: Math.round(20 + Math.random() * 65),
      luminaRightValue: Math.round(20 + Math.random() * 65),
      latencyMs: Math.round(900 + Math.random() * 1200),
      timestamp: Date.now(),
    }));
    onSimulateComplete(mock, 'LUMINA');
  };

  const simulateBelbin = () => {
    const mock: UserResponse[] = [];
    [1, 2, 3].forEach(setId => {
      const setItems = BELBIN_STATEMENTS.filter(s => s.setId === setId);
      const pts = new Array(setItems.length).fill(0);
      for (let p = 0; p < 10; p++) {
        pts[Math.floor(Math.random() * setItems.length)] += 1;
      }
      setItems.forEach((s, idx) => {
        mock.push({
          statementId: s.id,
          belbinPoints: pts[idx],
          latencyMs: Math.round(800 + Math.random() * 600),
          timestamp: Date.now(),
        });
      });
    });
    onSimulateComplete(mock, 'BELBIN');
  };

  const simulators: { id: string; label: string; run: () => void }[] = [
    { id: 'btn-fast-mock-simulator-hpi', label: 'HPI', run: () => simulateBinary(HPI_STATEMENTS, 'HPI', HpiScale.INQUISITIVE) },
    { id: 'btn-fast-mock-simulator-hds', label: 'HDS', run: () => simulateBinary(HDS_STATEMENTS, 'HDS', HdsScale.EXCITABLE) },
    { id: 'btn-fast-mock-simulator-mvpi', label: 'MVPI', run: () => simulateBinary(MVPI_STATEMENTS, 'MVPI', MvpiScale.POWER) },
    { id: 'btn-fast-mock-simulator-neopi', label: 'NEO-PI-3', run: () => simulateLikert(NEO_STATEMENTS, 'NEOPI', 5) },
    { id: 'btn-fast-mock-simulator-hexaco', label: 'HEXACO', run: () => simulateLikert(HEXACO_STATEMENTS, 'HEXACO', 5) },
    { id: 'btn-fast-mock-simulator-hexaco-bias', label: 'HEXACO (bias)', run: () => simulateLikert(HEXACO_STATEMENTS, 'HEXACO', 5, true) },
    { id: 'btn-fast-mock-simulator-saville', label: 'Saville', run: () => simulateLikert(SAVILLE_STATEMENTS, 'SAVILLE', 5) },
    { id: 'btn-fast-mock-simulator-pf16', label: '16PF', run: () => simulateLikert(PF16_STATEMENTS, 'PF16', 3) },
    { id: 'btn-fast-mock-simulator-cpi', label: 'CPI', run: () => simulateBinary(CPI_STATEMENTS, 'CPI') },
    { id: 'btn-fast-mock-simulator-opq32', label: 'OPQ32', run: simulateOpq },
    { id: 'btn-fast-mock-simulator-birkman', label: 'Birkman', run: simulateBirkman },
    { id: 'btn-fast-mock-simulator-facet5', label: 'Facet5', run: simulateFacet5 },
    { id: 'btn-fast-mock-simulator-lumina', label: 'Lumina', run: simulateLumina },
    { id: 'btn-fast-mock-simulator-enneagram', label: 'Enneagram', run: () => simulateLikert(ENNEAGRAM_STATEMENTS, 'ENNEAGRAM', 5) },
    { id: 'btn-fast-mock-simulator-belbin', label: 'Belbin', run: simulateBelbin },
    { id: 'btn-fast-mock-simulator-mbti', label: 'MBTI', run: () => simulateLikert(MBTI_STATEMENTS, 'MBTI', 5) },
  ];

  const passedCount = results.filter(r => r.passed).length;
  const failedCount = results.length - passedCount;

  return (
    <div id="self-test-suite-root" className="bg-white border border-slate-200 rounded-lg p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Verification & simulators</h2>
          <p className="text-xs text-slate-500">
            Check item counts across all 15 instruments or generate a sample report.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {results.length > 0 && (
            <span className="text-xs font-mono tabular-nums text-slate-600">
              {passedCount} passed{failedCount > 0 ? ` · ${failedCount} failed` : ''}
            </span>
          )}
          <button
            id="btn-run-all-tests"
            type="button"
            onClick={runAllTests}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap"
          >
            Run checks
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs text-slate-500">Simulate completed report</div>
        <div className="flex flex-wrap gap-1.5">
          {simulators.map(sim => (
            <button
              key={sim.id}
              id={sim.id}
              type="button"
              onClick={sim.run}
              className="px-2.5 py-1 text-xs font-mono text-slate-700 bg-slate-50 hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded transition-colors cursor-pointer whitespace-nowrap"
            >
              {sim.label}
            </button>
          ))}
        </div>
      </div>

      {results.length > 0 && (
        <div className="border border-slate-200 rounded-md overflow-hidden divide-y divide-slate-100 text-xs font-mono">
          {results.map(r => (
            <div key={r.name} className="px-3 py-2 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-slate-900">
                {r.passed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                )}
                <span>{r.name}</span>
              </div>
              <span className={r.passed ? 'text-slate-500' : 'text-rose-700'}>{r.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
