/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HPI_STATEMENTS } from './statements';
import { HDS_STATEMENTS } from './hdsStatements';
import { MVPI_STATEMENTS } from './mvpiStatements';
import { NEO_STATEMENTS } from './neoStatements';
import { HEXACO_STATEMENTS } from './hexacoStatements';
import { SAVILLE_STATEMENTS } from './savilleStatements';
import { PF16_STATEMENTS } from './pf16Statements';
import { CPI_STATEMENTS } from './cpiStatements';
import { OPQ_STATEMENTS } from './opqStatements';
import { BIRKMAN_STATEMENTS } from './birkmanStatements';
import { FACET5_STATEMENTS } from './facet5Statements';
import { LUMINA_STATEMENTS } from './luminaStatements';
import { ENNEAGRAM_STATEMENTS } from './enneagramStatements';
import { BELBIN_STATEMENTS } from './belbinStatements';
import { MBTI_STATEMENTS } from './mbtiStatements';
import { UserResponse, FullAssessmentReport } from './types';
import { calculateScores } from './utils/scoring';
import BinaryTriage from './components/BinaryTriage';
import LinearScaler from './components/LinearScaler';
import ForcedChoice from './components/ForcedChoice';
import CpiListTriage from './components/CpiListTriage';
import BirkmanTriage from './components/BirkmanTriage';
import LuminaDualSlider from './components/LuminaDualSlider';
import ResultsDashboard from './components/ResultsDashboard';
import SelfTestSuite from './components/SelfTestSuite';

export type AssessmentType =
  | 'HPI'
  | 'HDS'
  | 'MVPI'
  | 'NEOPI'
  | 'HEXACO'
  | 'SAVILLE'
  | 'PF16'
  | 'CPI'
  | 'OPQ32'
  | 'BIRKMAN'
  | 'FACET5'
  | 'LUMINA'
  | 'ENNEAGRAM'
  | 'BELBIN'
  | 'MBTI';

type FormatFilter = 'all' | 'binary' | 'likert' | 'forced' | 'continuous';

interface AssessmentInfo {
  type: AssessmentType;
  id: string;
  code: string;
  title: string;
  format: Exclude<FormatFilter, 'all'>;
  formatLabel: string;
  items: string;
  desc: string;
}

const ASSESSMENT_CARDS: AssessmentInfo[] = [
  {
    type: 'HPI',
    id: 'btn-initiate-hpi',
    code: 'HPI',
    title: 'Hogan Personality Inventory',
    format: 'binary',
    formatLabel: 'Binary',
    items: '200 items',
    desc: 'Everyday work and leadership traits across 7 scales.'
  },
  {
    type: 'HDS',
    id: 'btn-initiate-hds',
    code: 'HDS',
    title: 'Hogan Development Survey',
    format: 'binary',
    formatLabel: 'Binary',
    items: '168 items',
    desc: 'Behavioral tendencies that appear under stress across 11 scales.'
  },
  {
    type: 'MVPI',
    id: 'btn-initiate-mvpi',
    code: 'MVPI',
    title: 'Motives, Values, Preferences',
    format: 'binary',
    formatLabel: 'Binary',
    items: '80 items',
    desc: 'Core values and environmental fit across 10 motive scales.'
  },
  {
    type: 'NEOPI',
    id: 'btn-initiate-neopi',
    code: 'NEO-PI-3',
    title: 'Big Five Inventory',
    format: 'likert',
    formatLabel: '5-point Likert',
    items: '240 items',
    desc: 'Five primary personality domains split across 30 facets.'
  },
  {
    type: 'HEXACO',
    id: 'btn-initiate-hexaco',
    code: 'HEXACO-PI-R',
    title: 'Six-Factor Personality',
    format: 'likert',
    formatLabel: '5-point Likert',
    items: '48 items',
    desc: 'Big Five factors plus an Honesty-Humility dimension.'
  },
  {
    type: 'SAVILLE',
    id: 'btn-initiate-saville',
    code: 'Saville Wave',
    title: 'Professional Styles',
    format: 'forced',
    formatLabel: 'Likert + Ranking',
    items: '16 items',
    desc: 'Work style ratings followed by forced-choice tiebreakers.'
  },
  {
    type: 'PF16',
    id: 'btn-initiate-pf16',
    code: '16PF',
    title: 'Cattell Primary Factors',
    format: 'likert',
    formatLabel: '3-point Likert',
    items: '16 items',
    desc: 'Brief measure of 16 primary personality traits.'
  },
  {
    type: 'CPI',
    id: 'btn-initiate-cpi',
    code: 'CPI',
    title: 'California Psychological Inventory',
    format: 'binary',
    formatLabel: 'List triage',
    items: '260 items',
    desc: 'Social interaction and self-management across 20 scales.'
  },
  {
    type: 'OPQ32',
    id: 'btn-initiate-opq32',
    code: 'OPQ32',
    title: 'Occupational Personality',
    format: 'forced',
    formatLabel: 'Most / Least',
    items: '8 blocks',
    desc: 'Workplace preferences via ipsative forced-choice quads.'
  },
  {
    type: 'BIRKMAN',
    id: 'btn-initiate-birkman',
    code: 'Birkman',
    title: 'Dual-Perspective Method',
    format: 'binary',
    formatLabel: 'Dual binary',
    items: '10 items',
    desc: 'Compares usual behavior with expected team support.'
  },
  {
    type: 'FACET5',
    id: 'btn-initiate-facet5',
    code: 'Facet5',
    title: 'Five-Factor Differential',
    format: 'continuous',
    formatLabel: 'Continuous slider',
    items: '8 items',
    desc: 'Semantic differential placement across five work factors.'
  },
  {
    type: 'LUMINA',
    id: 'btn-initiate-lumina',
    code: 'Lumina Spark',
    title: 'Dual-Aspect Profile',
    format: 'continuous',
    formatLabel: 'Dual slider',
    items: '8 items',
    desc: 'Rates opposing behavioral traits on independent tracks.'
  },
  {
    type: 'ENNEAGRAM',
    id: 'btn-initiate-enneagram',
    code: 'Enneagram',
    title: 'Workplace Archetypes',
    format: 'likert',
    formatLabel: '5-point Likert',
    items: '18 items',
    desc: 'Work motivations and habits across nine type profiles.'
  },
  {
    type: 'BELBIN',
    id: 'btn-initiate-belbin',
    code: 'Belbin',
    title: 'Team Roles Matrix',
    format: 'forced',
    formatLabel: 'Point pool (10)',
    items: '3 sets',
    desc: 'Distributes 10 points per set across eight team roles.'
  },
  {
    type: 'MBTI',
    id: 'btn-initiate-mbti',
    code: 'MBTI',
    title: 'Four-Letter Typology',
    format: 'likert',
    formatLabel: '5-point Likert',
    items: '16 items',
    desc: 'Preference ratings across E/I, S/N, T/F, and J/P domains.'
  }
];

const FORMAT_FILTERS: { id: FormatFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'binary', label: 'Binary' },
  { id: 'likert', label: 'Likert' },
  { id: 'forced', label: 'Forced choice' },
  { id: 'continuous', label: 'Continuous' }
];

export default function App() {
  const [phase, setPhase] = useState<'welcome' | 'testing' | 'results'>('welcome');
  const [assessmentType, setAssessmentType] = useState<AssessmentType>('HPI');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<UserResponse[]>([]);
  const [report, setReport] = useState<FullAssessmentReport | null>(null);
  const [showDevConsole, setShowDevConsole] = useState(false);
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');

  // Saville multi-stage states
  const [savilleStage, setSavilleStage] = useState<'rating' | 'tiebreaker'>('rating');
  const [tiedStatements, setTiedStatements] = useState<any[]>([]);
  const [initialRatingsMap, setInitialRatingsMap] = useState<Record<number, number>>({});

  const visibleCards = useMemo(() => {
    if (formatFilter === 'all') return ASSESSMENT_CARDS;
    return ASSESSMENT_CARDS.filter(card => card.format === formatFilter);
  }, [formatFilter]);

  const statements =
    assessmentType === 'HPI' ? HPI_STATEMENTS :
    assessmentType === 'HDS' ? HDS_STATEMENTS :
    assessmentType === 'MVPI' ? MVPI_STATEMENTS :
    assessmentType === 'NEOPI' ? NEO_STATEMENTS :
    assessmentType === 'HEXACO' ? HEXACO_STATEMENTS :
    assessmentType === 'SAVILLE' ? SAVILLE_STATEMENTS :
    assessmentType === 'PF16' ? PF16_STATEMENTS :
    assessmentType === 'CPI' ? CPI_STATEMENTS :
    assessmentType === 'OPQ32' ? (OPQ_STATEMENTS as any) :
    assessmentType === 'BIRKMAN' ? (BIRKMAN_STATEMENTS as any) :
    assessmentType === 'FACET5' ? (FACET5_STATEMENTS as any) :
    assessmentType === 'LUMINA' ? (LUMINA_STATEMENTS as any) :
    assessmentType === 'ENNEAGRAM' ? ENNEAGRAM_STATEMENTS :
    assessmentType === 'BELBIN' ? (BELBIN_STATEMENTS as any) :
    MBTI_STATEMENTS;

  const currentBelbinSet = assessmentType === 'BELBIN'
    ? BELBIN_STATEMENTS.filter(s => s.setId === currentIndex + 1)
    : [];

  const handleStartAssessment = (type: AssessmentType) => {
    setAssessmentType(type);
    setResponses([]);
    setCurrentIndex(0);
    setReport(null);
    setPhase('testing');
    setShowDevConsole(false);
    setSavilleStage('rating');
    setTiedStatements([]);
    setInitialRatingsMap({});
  };

  const handleCpiAnswer = (statementId: number, agree: boolean, latencyMs: number) => {
    setResponses(prev => {
      const exists = prev.some(r => r.statementId === statementId);
      if (exists) {
        return prev.map(r => r.statementId === statementId ? { ...r, agree, latencyMs, timestamp: Date.now() } : r);
      }
      return [...prev, { statementId, agree, latencyMs, timestamp: Date.now() }];
    });
  };

  const handleCpiComplete = (completedResponses: UserResponse[]) => {
    setReport(calculateScores(completedResponses, 'CPI'));
    setPhase('results');
  };

  const handleOpqGroupAnswer = (mostId: number, leastId: number, latencyMs: number) => {
    const currentGroupId = OPQ_STATEMENTS[currentIndex].id;
    const newResponse: UserResponse = {
      statementId: 9500 + currentGroupId,
      opqMostId: mostId,
      opqLeastId: leastId,
      latencyMs,
      timestamp: Date.now()
    };

    const nextResponses = [...responses, newResponse];
    setResponses(nextResponses);

    if (currentIndex < OPQ_STATEMENTS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setReport(calculateScores(nextResponses, 'OPQ32'));
      setPhase('results');
    }
  };

  const handleBirkmanAnswer = (statementId: number, context: 'A' | 'B', agree: boolean, latencyMs: number) => {
    setResponses(prev => {
      const filtered = prev.filter(r => !(r.statementId === statementId && r.birkmanContext === context));
      return [...filtered, {
        statementId,
        birkmanContext: context,
        agree,
        latencyMs,
        timestamp: Date.now()
      }];
    });
  };

  const handleBirkmanCompleteStatement = () => {
    if (currentIndex < BIRKMAN_STATEMENTS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setReport(calculateScores(responses, 'BIRKMAN'));
      setPhase('results');
    }
  };

  const handleAnswer = (agreeOrValue: boolean | number, latencyMs: number) => {
    const currentStatement = statements[currentIndex];
    const isAgree = typeof agreeOrValue === 'boolean' ? agreeOrValue : agreeOrValue >= 3;
    const likertValue = typeof agreeOrValue === 'number' ? agreeOrValue : undefined;

    const newResponse: UserResponse = {
      statementId: currentStatement.id,
      agree: isAgree,
      likertValue,
      latencyMs,
      timestamp: Date.now()
    };

    const nextResponses = [...responses, newResponse];
    setResponses(nextResponses);

    if (currentIndex < statements.length - 1) {
      setCurrentIndex(prev => prev + 1);
      return;
    }

    if (assessmentType === 'SAVILLE') {
      const maxRating = Math.max(...nextResponses.map(r => r.likertValue || 0));
      let maxRatedResponses = nextResponses.filter(r => r.likertValue === maxRating);

      if (maxRatedResponses.length < 2 && maxRating > 1) {
        const secondMaxRating = Math.max(
          ...nextResponses.filter(r => (r.likertValue || 0) < maxRating).map(r => r.likertValue || 0)
        );
        maxRatedResponses = nextResponses.filter(
          r => r.likertValue === maxRating || r.likertValue === secondMaxRating
        );
      }

      if (maxRatedResponses.length >= 2) {
        const tiedIds = new Set(maxRatedResponses.map(r => r.statementId));
        const tied = SAVILLE_STATEMENTS.filter(s => tiedIds.has(s.id));
        const ratingsMap: Record<number, number> = {};
        nextResponses.forEach(r => {
          if (tiedIds.has(r.statementId)) {
            ratingsMap[r.statementId] = r.likertValue || 5;
          }
        });

        setTiedStatements(tied);
        setInitialRatingsMap(ratingsMap);
        setSavilleStage('tiebreaker');
        return;
      }
    }

    setReport(calculateScores(nextResponses, assessmentType));
    setPhase('results');
  };

  const handleSavilleTiebreakerComplete = (rankedItemIds: number[]) => {
    const updatedResponses = responses.map(r => {
      const rankIndex = rankedItemIds.indexOf(r.statementId);
      return rankIndex !== -1 ? { ...r, ipsativeRank: rankIndex + 1 } : r;
    });

    setResponses(updatedResponses);
    setReport(calculateScores(updatedResponses, 'SAVILLE'));
    setPhase('results');
  };

  const handleFacet5Answer = (value: number, latencyMs: number) => {
    const currentStatement = statements[currentIndex];
    const nextResponses: UserResponse[] = [
      ...responses,
      { statementId: currentStatement.id, facet5Value: value, latencyMs, timestamp: Date.now() }
    ];
    setResponses(nextResponses);

    if (currentIndex < statements.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setReport(calculateScores(nextResponses, 'FACET5'));
      setPhase('results');
    }
  };

  const handleLuminaAnswer = (leftValue: number, rightValue: number, latencyMs: number) => {
    const currentStatement = statements[currentIndex];
    const nextResponses: UserResponse[] = [
      ...responses,
      {
        statementId: currentStatement.id,
        luminaLeftValue: leftValue,
        luminaRightValue: rightValue,
        latencyMs,
        timestamp: Date.now()
      }
    ];
    setResponses(nextResponses);

    if (currentIndex < statements.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setReport(calculateScores(nextResponses, 'LUMINA'));
      setPhase('results');
    }
  };

  const handleBelbinAnswer = (allocations: Record<number, number>, latencyMs: number) => {
    const newResponses = Object.entries(allocations).map(([id, points]) => ({
      statementId: Number(id),
      belbinPoints: points,
      latencyMs: Math.round(latencyMs / 8),
      timestamp: Date.now()
    }));

    const nextResponses = [...responses, ...newResponses];
    setResponses(nextResponses);

    if (currentIndex < 2) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setReport(calculateScores(nextResponses, 'BELBIN'));
      setPhase('results');
    }
  };

  const handleSimulateComplete = (mockResponses: UserResponse[], type: AssessmentType) => {
    setAssessmentType(type);
    setResponses(mockResponses);
    setReport(calculateScores(mockResponses, type));
    setPhase('results');
    setShowDevConsole(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setResponses([]);
    setCurrentIndex(0);
    setReport(null);
    setPhase('welcome');
  };

  const activeInfo = ASSESSMENT_CARDS.find(c => c.type === assessmentType);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Header shown only during testing or results */}
      {phase !== 'welcome' && (
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 h-14 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleRestart}
              className="text-sm font-semibold text-slate-900 hover:text-slate-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              Personality Assessment Suites
            </button>

            <nav className="hidden sm:flex items-center gap-6 text-xs text-slate-500">
              <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                {activeInfo?.code} · {phase === 'testing' ? 'In progress' : 'Report'}
              </span>
            </nav>

            <button
              type="button"
              onClick={() => setShowDevConsole(prev => !prev)}
              className="text-xs font-medium text-slate-700 hover:text-slate-900 px-3 py-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showDevConsole ? 'Close test suite' : 'Test suite'}
            </button>
          </div>
        </header>
      )}

      <main className="flex-1 w-full">
        {/* Optional verification & simulator drawer */}
        <AnimatePresence>
          {showDevConsole && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 pt-6"
            >
              <SelfTestSuite onSimulateComplete={handleSimulateComplete} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {phase === 'welcome' && (
            <motion.section
              key="welcome-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6"
            >
              {/* Slim Hero Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="space-y-1">
                  <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                    Personality Assessment Suites
                  </h1>
                  <p className="text-sm text-slate-600">
                    15 client-side instruments. Select an assessment to start.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowDevConsole(prev => !prev)}
                  className="self-start sm:self-auto text-xs font-medium text-slate-700 hover:text-slate-900 px-3 py-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {showDevConsole ? 'Close test suite' : 'Test suite'}
                </button>
              </div>

              {/* Format filter bar */}
              <div
                role="tablist"
                aria-label="Filter assessments by response format"
                className="flex flex-wrap items-center gap-1 border-b border-slate-200/80 pb-3"
              >
                {FORMAT_FILTERS.map(tab => {
                  const isActive = formatFilter === tab.id;
                  const count = tab.id === 'all'
                    ? ASSESSMENT_CARDS.length
                    : ASSESSMENT_CARDS.filter(c => c.format === tab.id).length;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFormatFilter(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      {tab.label}{' '}
                      <span className={`font-mono tabular-nums ml-1 ${isActive ? 'text-slate-300' : 'text-slate-400'}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Minimal flat grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                {visibleCards.map(card => (
                  <article
                    key={card.type}
                    className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between gap-4 hover:border-slate-400 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="text-xs font-mono text-slate-500 tabular-nums">
                        {card.items} · {card.formatLabel}
                      </div>
                      <h2 className="text-sm font-semibold text-slate-900 leading-snug">
                        {card.code}
                      </h2>
                      <p className="text-xs text-slate-500 leading-snug">
                        {card.title}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        {card.desc}
                      </p>
                    </div>

                    <button
                      id={card.id}
                      type="button"
                      onClick={() => handleStartAssessment(card.type)}
                      className="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-medium text-slate-900 bg-slate-50 hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded-md transition-colors cursor-pointer"
                    >
                      <span>Start</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </article>
                ))}
              </div>

              {/* Quiet reference note */}
              <p className="text-xs text-slate-500 font-mono pt-2">
                Keyboard shortcuts supported · Response latency logged in ms · No backtracking · All data stays local
              </p>
            </motion.section>
          )}

          {phase === 'testing' && (
            <motion.section
              key="testing-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-full py-6 sm:py-10"
            >
              {assessmentType === 'SAVILLE' ? (
                savilleStage === 'tiebreaker' ? (
                  <ForcedChoice
                    tiedItems={tiedStatements}
                    initialRatings={initialRatingsMap}
                    onComplete={handleSavilleTiebreakerComplete}
                  />
                ) : (
                  <LinearScaler
                    statement={statements[currentIndex]}
                    currentIndex={currentIndex}
                    totalCount={statements.length}
                    onAnswer={handleAnswer}
                  />
                )
              ) : assessmentType === 'NEOPI' ||
                assessmentType === 'HEXACO' ||
                assessmentType === 'PF16' ||
                assessmentType === 'ENNEAGRAM' ||
                assessmentType === 'MBTI' ? (
                <LinearScaler
                  statement={statements[currentIndex]}
                  currentIndex={currentIndex}
                  totalCount={statements.length}
                  onAnswer={handleAnswer}
                  scaleSteps={assessmentType === 'PF16' ? '3' : '5'}
                />
              ) : assessmentType === 'BELBIN' ? (
                <ForcedChoice
                  allocationMode="point_pool"
                  belbinSet={currentBelbinSet}
                  currentIndex={currentIndex}
                  totalCount={3}
                  poolSize={10}
                  onAnswerBelbinSet={handleBelbinAnswer}
                />
              ) : assessmentType === 'CPI' ? (
                <CpiListTriage
                  statements={statements}
                  responses={responses}
                  onAnswer={handleCpiAnswer}
                  onComplete={handleCpiComplete}
                />
              ) : assessmentType === 'OPQ32' ? (
                <ForcedChoice
                  allocationMode="ipsative_most_least"
                  opqGroup={statements[currentIndex]}
                  currentIndex={currentIndex}
                  totalCount={statements.length}
                  onAnswerOpqGroup={handleOpqGroupAnswer}
                />
              ) : assessmentType === 'BIRKMAN' ? (
                <BirkmanTriage
                  statement={statements[currentIndex]}
                  currentIndex={currentIndex}
                  totalCount={statements.length}
                  onAnswer={handleBirkmanAnswer}
                  onComplete={handleBirkmanCompleteStatement}
                  allResponses={responses}
                />
              ) : assessmentType === 'FACET5' ? (
                <LinearScaler
                  statement={statements[currentIndex]}
                  currentIndex={currentIndex}
                  totalCount={statements.length}
                  onAnswer={handleFacet5Answer}
                  scaleSteps="0"
                />
              ) : assessmentType === 'LUMINA' ? (
                <LuminaDualSlider
                  statement={statements[currentIndex]}
                  currentIndex={currentIndex}
                  totalCount={statements.length}
                  onAnswer={handleLuminaAnswer}
                />
              ) : (
                <BinaryTriage
                  statement={statements[currentIndex]}
                  currentIndex={currentIndex}
                  totalCount={statements.length}
                  onAnswer={handleAnswer}
                  assessmentType={assessmentType as 'HPI' | 'HDS' | 'MVPI'}
                />
              )}
            </motion.section>
          )}

          {phase === 'results' && report && (
            <motion.section
              key="results-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-full"
            >
              <ResultsDashboard report={report} onRestart={handleRestart} />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer shown only during testing or results */}
      {phase !== 'welcome' && (
        <footer className="border-t border-slate-200 bg-white px-4 sm:px-6 py-4 text-xs text-slate-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>Personality Assessment Suites</span>
            <span className="font-mono">Local execution · No data uploaded</span>
          </div>
        </footer>
      )}
    </div>
  );
}
