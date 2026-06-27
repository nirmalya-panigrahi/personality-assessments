/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  ChevronRight, 
  Play, 
  HelpCircle, 
  Keyboard, 
  Activity, 
  ShieldCheck, 
  Terminal,
  Cpu,
  Clock,
  ExternalLink,
  Layers,
  Sparkles,
  AlertOctagon,
  ArrowRight,
  TrendingUp,
  UserCheck
} from 'lucide-react';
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
import { Compass } from 'lucide-react';

export default function App() {
  const [phase, setPhase] = useState<'welcome' | 'testing' | 'results'>('welcome');
  const [assessmentType, setAssessmentType] = useState<'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM'>('HPI');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<UserResponse[]>([]);
  const [report, setReport] = useState<FullAssessmentReport | null>(null);
  const [showDevConsole, setShowDevConsole] = useState(false);
  const [demoKeyPress, setDemoKeyPress] = useState<string | null>(null);

  // Saville multi-stage wizard states
  const [savilleStage, setSavilleStage] = useState<'rating' | 'tiebreaker'>('rating');
  const [tiedStatements, setTiedStatements] = useState<any[]>([]);
  const [initialRatingsMap, setInitialRatingsMap] = useState<Record<number, number>>({});

  // Monitor arrow-key activity in landing page as an interactive calibration widget
  useEffect(() => {
    if (phase !== 'welcome') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setDemoKeyPress('LEFT (Disagree)');
        setTimeout(() => setDemoKeyPress(null), 800);
      } else if (e.key === 'ArrowRight') {
        setDemoKeyPress('RIGHT (Agree)');
        setTimeout(() => setDemoKeyPress(null), 800);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase]);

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
    ENNEAGRAM_STATEMENTS;

  const handleStartAssessment = (type: 'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM') => {
    setAssessmentType(type);
    setResponses([]);
    setCurrentIndex(0);
    setReport(null);
    setPhase('testing');
    setSavilleStage('rating');
    setTiedStatements([]);
    setInitialRatingsMap({});
  };

  const handleCpiAnswer = (statementId: number, agree: boolean, latencyMs: number) => {
    setResponses(prev => {
      const exists = prev.some(r => r.statementId === statementId);
      if (exists) {
        return prev.map(r => r.statementId === statementId ? { ...r, agree, latencyMs, timestamp: Date.now() } : r);
      } else {
        return [...prev, { statementId, agree, latencyMs, timestamp: Date.now() }];
      }
    });
  };

  const handleCpiComplete = (completedResponses: UserResponse[]) => {
    const finalReport = calculateScores(completedResponses, 'CPI');
    setReport(finalReport);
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
      const finalReport = calculateScores(nextResponses, 'OPQ32');
      setReport(finalReport);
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
      const finalReport = calculateScores(responses, 'BIRKMAN');
      setReport(finalReport);
      setPhase('results');
    }
  };

  const handleAnswer = (agreeOrValue: boolean | number, latencyMs: number) => {
    const currentStatement = statements[currentIndex];
    
    let isAgree = true;
    let likertValue: number | undefined = undefined;
    
    if (typeof agreeOrValue === 'boolean') {
      isAgree = agreeOrValue;
    } else {
      likertValue = agreeOrValue;
      isAgree = agreeOrValue >= 3;
    }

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
    } else {
      // Completed all items in the chosen assessment!
      if (assessmentType === 'SAVILLE') {
        // Find the maximum rating value provided
        const maxRating = Math.max(...nextResponses.map(r => r.likertValue || 0));
        let maxRatedResponses = nextResponses.filter(r => r.likertValue === maxRating);

        // If there is no tie (less than 2 items), expand to next level
        if (maxRatedResponses.length < 2 && maxRating > 1) {
          const secondMaxRating = Math.max(...nextResponses.filter(r => (r.likertValue || 0) < maxRating).map(r => r.likertValue || 0));
          maxRatedResponses = nextResponses.filter(r => r.likertValue === maxRating || r.likertValue === secondMaxRating);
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
        } else {
          const finalReport = calculateScores(nextResponses, assessmentType);
          setReport(finalReport);
          setPhase('results');
        }
      } else {
        const finalReport = calculateScores(nextResponses, assessmentType);
        setReport(finalReport);
        setPhase('results');
      }
    }
  };

  const handleSavilleTiebreakerComplete = (rankedItemIds: number[]) => {
    const updatedResponses = responses.map(r => {
      const rankIndex = rankedItemIds.indexOf(r.statementId);
      if (rankIndex !== -1) {
        return {
          ...r,
          ipsativeRank: rankIndex + 1
        };
      }
      return r;
    });

    setResponses(updatedResponses);
    const finalReport = calculateScores(updatedResponses, 'SAVILLE');
    setReport(finalReport);
    setPhase('results');
  };

  const handleFacet5Answer = (value: number, latencyMs: number) => {
    const currentStatement = statements[currentIndex];
    const newResponse: UserResponse = {
      statementId: currentStatement.id,
      facet5Value: value,
      latencyMs,
      timestamp: Date.now()
    };

    const nextResponses = [...responses, newResponse];
    setResponses(nextResponses);

    if (currentIndex < statements.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      const finalReport = calculateScores(nextResponses, 'FACET5');
      setReport(finalReport);
      setPhase('results');
    }
  };

  const handleLuminaAnswer = (leftValue: number, rightValue: number, latencyMs: number) => {
    const currentStatement = statements[currentIndex];
    const newResponse: UserResponse = {
      statementId: currentStatement.id,
      luminaLeftValue: leftValue,
      luminaRightValue: rightValue,
      latencyMs,
      timestamp: Date.now()
    };

    const nextResponses = [...responses, newResponse];
    setResponses(nextResponses);

    if (currentIndex < statements.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      const finalReport = calculateScores(nextResponses, 'LUMINA');
      setReport(finalReport);
      setPhase('results');
    }
  };

  const handleSimulateComplete = (mockResponses: UserResponse[], type: 'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM') => {
    setAssessmentType(type);
    const simulatedReport = calculateScores(mockResponses, type);
    setResponses(mockResponses);
    setReport(simulatedReport);
    setPhase('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setResponses([]);
    setCurrentIndex(0);
    setReport(null);
    setPhase('welcome');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      
      {/* Upper Navigation Bar */}
      <header className="bg-white border-b border-slate-200/60 shadow-2xs py-4 px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-mono font-bold text-base tracking-tighter">
              HPS
            </div>
            <div>
              <div className="text-sm font-bold text-slate-800 tracking-tight flex items-center gap-1.5">
                Hogan Psychometric Suite
                <span className="text-3xs bg-slate-100 text-slate-600 border border-slate-200 font-mono px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  HPS v2.0
                </span>
              </div>
              <p className="text-3xs text-slate-400 font-mono tracking-widest uppercase">Professional Reputation & Stress Diagnosis</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowDevConsole(prev => !prev)}
              className="text-2xs font-mono px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg border border-slate-200 flex items-center gap-1.5 cursor-pointer active:scale-95 transition"
            >
              <Cpu className="w-3.5 h-3.5" />
              {showDevConsole ? "Hide Test Suite" : "Psychometric Test Suite"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="flex-grow flex items-center justify-center py-8">
        <div className="w-full">
          
          {/* Developer/Simulation Panel Overlay */}
          <AnimatePresence>
            {showDevConsole && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto px-4 mb-8"
              >
                <SelfTestSuite onSimulateComplete={handleSimulateComplete} />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            
            {/* Phase 1: Assessment Chooser Hero Page */}
            {phase === 'welcome' && (
              <motion.div
                key="welcome-screen"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="max-w-5xl mx-auto px-4 space-y-10"
              >
                {/* Hero Headline */}
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900/5 text-slate-700 rounded-full border border-slate-200 text-xs font-mono font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                    GOLD STANDARD PSYCHOMETRICS
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 font-semibold tracking-tight">
                    Everyday Bright Side. Stress Derailers. Drivers & Big Five.
                  </h2>
                  <p className="text-slate-500 max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed">
                    Hogan & Big Five psychometrics help diagnose core potential, high-stakes derailment risks, values, and behavioral characteristics. Choose an assessment below.
                  </p>
                </div>

                {/* FIVE ASSESSMENT SELECTOR CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  
                  {/* CARD 1: HPI */}
                  <div className="bg-white border-t-4 border-t-teal-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100 uppercase tracking-widest">
                          Bright-Side Potential
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          200 Items
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-teal-500" />
                          HPI (Personality Inventory)
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Assesses everyday characteristics that shape how you work, lead, collaborate, and manage yourself under normal conditions.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED PRIMARY SCALES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Adjustment</div>
                          <div>• Ambition</div>
                          <div>• Sociability</div>
                          <div>• Sensitivity</div>
                          <div>• Prudence</div>
                          <div>• Inquisitive</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-hpi"
                      onClick={() => handleStartAssessment('HPI')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 200-Item HPI
                    </button>
                  </div>

                  {/* CARD 2: HDS */}
                  <div className="bg-white border-t-4 border-t-rose-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100 uppercase tracking-widest">
                          Stress & Career Derailers
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          168 Items
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <AlertOctagon className="w-4 h-4 text-rose-500 animate-pulse" />
                          HDS (Development Survey)
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Assesses "dark side" behaviors, overplayed strengths, and dysfunctional habits that emerge under stress or fatigue.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED DERAILER SCALES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Excitable</div>
                          <div>• Skeptical</div>
                          <div>• Cautious</div>
                          <div>• Reserved</div>
                          <div>• Leisurely</div>
                          <div>• Bold & Diligent</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-hds"
                      onClick={() => handleStartAssessment('HDS')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 168-Item HDS
                    </button>
                  </div>

                  {/* CARD 3: MVPI */}
                  <div className="bg-white border-t-4 border-t-amber-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 uppercase tracking-widest">
                          Motive Drivers & Values
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          80 Items
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-amber-500" />
                          MVPI (Motives & Values)
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Evaluates core personal motivators, value drivers, and the organizational environments where you thrive.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED VALUES SCALES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Aesthetic</div>
                          <div>• Affiliation</div>
                          <div>• Altruistic</div>
                          <div>• Commerce</div>
                          <div>• Hedonism</div>
                          <div>• Power & Security</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-mvpi"
                      onClick={() => handleStartAssessment('MVPI')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 80-Item MVPI
                    </button>
                  </div>

                  {/* CARD 4: NEO-PI-3 */}
                  <div className="bg-white border-t-4 border-t-indigo-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 uppercase tracking-widest">
                          Five-Factor Personality
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          240 Items
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-indigo-500" />
                          NEO-PI-3 (Big Five Factor)
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Maps five core domains of personality split across 30 distinct behavioral facets on an intuitive 5-point scale.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED DOMAIN SCALES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Neuroticism</div>
                          <div>• Extraversion</div>
                          <div>• Openness</div>
                          <div>• Agreeableness</div>
                          <div>• Conscientiousness</div>
                          <div>• 30 Sub-Facets</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-neopi"
                      onClick={() => handleStartAssessment('NEOPI')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 240-Item NEO-PI-3
                    </button>
                  </div>

                  {/* CARD 5: HEXACO-PI-R */}
                  <div className="bg-white border-t-4 border-t-violet-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded border border-violet-100 uppercase tracking-widest">
                          Six-Factor Personality
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          48 Items
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Compass className="w-4 h-4 text-violet-500" />
                          HEXACO-PI-R
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Assesses the standard Big Five factors alongside a crucial sixth scale measuring Honesty-Humility dimensions.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED PRIMARY SCALES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Honesty-Humility</div>
                          <div>• Emotionality</div>
                          <div>• Extraversion</div>
                          <div>• Agreeableness</div>
                          <div>• Conscientiousness</div>
                          <div>• Openness</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-hexaco"
                      onClick={() => handleStartAssessment('HEXACO')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 48-Item HEXACO
                    </button>
                  </div>

                  {/* CARD 6: SAVILLE WAVE */}
                  <div className="bg-white border-t-4 border-t-indigo-600 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 uppercase tracking-widest">
                          Professional Styles & Motives
                        </span>
                        <span className="text-2xs font-mono text-indigo-550 font-bold">
                          16 Items (Dual-Stage)
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Compass className="w-4 h-4 text-indigo-600 animate-spin-slow" />
                          Saville Wave
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Measures overlapping professional behaviors. Uses Stage 1 Likert ratings followed by Stage 2 Forced-Choice tiebreakers.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED PROFESSIONAL CLUSTERS:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Thought</div>
                          <div>• Influence</div>
                          <div>• Adaptability</div>
                          <div>• Delivery</div>
                          <div>• 16 Detailed Styles</div>
                          <div>• Ipsative Scaling</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-saville"
                      onClick={() => handleStartAssessment('SAVILLE')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 16-Item Saville Wave
                    </button>
                  </div>

                  {/* CARD 7: 16PF ASSESSMENT */}
                  <div className="bg-white border-t-4 border-t-emerald-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-widest">
                          Primary Traits & Factors
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          16 Items
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-emerald-500" />
                          16PF Assessment
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Measures Cattell’s 16 primary personality trait factor statements using a neutral, descriptive tone and 3-option selection.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED PRIMARY FACTORS:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Warmth & Reasoning</div>
                          <div>• Emotional Stability</div>
                          <div>• Dominance & Liveliness</div>
                          <div>• Rule-Consciousness</div>
                          <div>• Social Boldness</div>
                          <div>• 16 Primary Scales</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-pf16"
                      onClick={() => handleStartAssessment('PF16')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 16-Item 16PF
                    </button>
                  </div>

                  {/* CARD 8: CPI Personality */}
                  <div className="bg-white border-t-4 border-t-indigo-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 uppercase tracking-widest">
                          Social & Leadership Dynamics
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          260 Items (Triage)
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-indigo-500" />
                          California Psych (CPI)
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Measures social interaction, leadership potential, and self-management using an infinite-scroll triage format.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED CPI SCALES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Dominance (Do)</div>
                          <div>• Empathy (Em)</div>
                          <div>• Independence (In)</div>
                          <div>• Responsibility (Re)</div>
                          <div>• Tolerance (To)</div>
                          <div>• 20 Leadership Scales</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-cpi"
                      onClick={() => handleStartAssessment('CPI')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 260-Item CPI
                    </button>
                  </div>

                  {/* CARD 9: OPQ32 Personality */}
                  <div className="bg-white border-t-4 border-t-indigo-600 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 uppercase tracking-widest">
                          Occupational Styles (SHL)
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          8 Blocks (Ipsative)
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-indigo-600" />
                          OPQ32 Personality
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Generates statement groups with 4 distinct professional behaviors. Uses ipsative forced-choice selection to map your workplace style.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED STYLES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Relationships</div>
                          <div>• Thinking</div>
                          <div>• Feelings</div>
                          <div>• Dynamism</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-opq32"
                      onClick={() => handleStartAssessment('OPQ32')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 8-Block OPQ32
                    </button>
                  </div>

                  {/* CARD 10: Birkman Method */}
                  <div className="bg-white border-t-4 border-t-amber-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 uppercase tracking-widest">
                          Dual-Perspective Inventory
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          10 Items (Triage)
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-amber-500" />
                          Birkman Method
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Evaluates self-reflection items split into twin contexts: "How I typically act" versus "What I expect from my manager and team."
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED PERSPECTIVES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Social Energy</div>
                          <div>• Activity Level</div>
                          <div>• Structure</div>
                          <div>• Authority</div>
                          <div>• Empathy</div>
                          <div>• Thought</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-birkman"
                      onClick={() => handleStartAssessment('BIRKMAN')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 10-Item Birkman
                    </button>
                  </div>

                  {/* CARD 11: Facet5 */}
                  <div className="bg-white border-t-4 border-t-indigo-600 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 uppercase tracking-widest">
                          Continuous Differential
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          8 Items (Slider)
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Activity className="w-4 h-4 text-indigo-600 animate-pulse" />
                          Facet5 Personality
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Maps continuous personality dimensions built on classic semantic differential pairings (Left Pole vs Right Pole) using a raw pixel-coordinate slider.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED FACTORS:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Will (Determination)</div>
                          <div>• Energy (Activity)</div>
                          <div>• Affiliation (Support)</div>
                          <div>• Control (Discipline)</div>
                          <div>• Emotionality (Tension)</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-facet5"
                      onClick={() => handleStartAssessment('FACET5')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 8-Item Facet5
                    </button>
                  </div>

                  {/* CARD 12: Lumina Spark */}
                  <div className="bg-white border-t-4 border-t-pink-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded border border-pink-100 uppercase tracking-widest">
                          Co-Presence Aspect
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          8 Dual Items (Dual-Slider)
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-pink-500 animate-pulse" />
                          Lumina Spark
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Measures polar opposite traits simultaneously using dual parallel horizontal slider bars. Captures versatile adaptive behaviors and behavioral "co-presence".
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">MEASURED OPPOSITES:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Introvert vs Extravert</div>
                          <div>• Earthy vs Big Picture</div>
                          <div>• Outcome vs People</div>
                          <div>• Discipline vs Adaptable</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-lumina"
                      onClick={() => handleStartAssessment('LUMINA')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 8-Item Lumina Spark
                    </button>
                  </div>

                  {/* CARD 13: Enneagram (Corporate) */}
                  <div className="bg-white border-t-4 border-t-violet-500 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xs font-mono font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded border border-violet-100 uppercase tracking-widest">
                          Core Drivers
                        </span>
                        <span className="text-2xs font-mono text-slate-400">
                          18 Items (5-Pt Likert)
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Compass className="w-4 h-4 text-violet-500" />
                          Enneagram (Corporate)
                        </h3>
                        <p className="text-2xs text-slate-500 mt-1 leading-relaxed">
                          Uncovers subconscious professional drivers, blind spots, and defense mechanisms across the 9 primary archetypes. Uses standardized 5-point Likert scale layout blocks.
                        </p>
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-3xs font-mono font-bold text-slate-400 tracking-wider uppercase block">PRIMARY TYPES COVERED:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-3xs text-slate-600 font-mono">
                          <div>• Perfectionist & Helper</div>
                          <div>• Achiever & Individualist</div>
                          <div>• Investigator & Loyalist</div>
                          <div>• Enthusiast & Challenger</div>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-initiate-enneagram"
                      onClick={() => handleStartAssessment('ENNEAGRAM')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 cursor-pointer text-xs"
                    >
                      <Play className="w-3 h-3 fill-white text-white" />
                      Begin 18-Item Enneagram
                    </button>
                  </div>

                </div>

                {/* Structural constraints grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto pt-4">
                  <div className="bg-white border border-slate-200/70 p-4 rounded-xl space-y-1">
                    <div className="flex items-center gap-2">
                      <Keyboard className="w-4 h-4 text-slate-600" />
                      <h4 className="font-semibold text-slate-850 text-xs">Rapid Triage Protocol</h4>
                    </div>
                    <p className="text-2xs text-slate-500 leading-relaxed">
                      Optimized for speed. Use the physical <kbd className="bg-slate-100 px-1 rounded font-mono text-slate-600">Left Arrow</kbd> key for Disagree, and the <kbd className="bg-slate-100 px-1 rounded font-mono text-slate-600">Right Arrow</kbd> key for Agree.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200/70 p-4 rounded-xl space-y-1">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-slate-600 animate-pulse" />
                      <h4 className="font-semibold text-slate-850 text-xs">Timing & Latency Capture</h4>
                    </div>
                    <p className="text-2xs text-slate-500 leading-relaxed">
                      Our metrics engine tracks decision latency millisecond variations. Fluctuations detect hesitation, calibration biases, and fatigue curves.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200/70 p-4 rounded-xl space-y-1">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-600" />
                      <h4 className="font-semibold text-slate-850 text-xs">backtrackingAllowed="false"</h4>
                    </div>
                    <p className="text-2xs text-slate-500 leading-relaxed">
                      Anti-gaming mechanism. You cannot backtrack or modify past responses. This captures raw subconscious professional intuition perfectly.
                    </p>
                  </div>
                </div>

                {/* Keyboard Calibration Practice widget */}
                <div className="bg-slate-100/80 border border-slate-200/60 rounded-2xl p-4 max-w-md mx-auto space-y-2 text-center">
                  <div className="text-3xs font-mono font-bold text-slate-500 tracking-wider">
                    OPTIONAL HARDWARE KEYBOARD CALIBRATION
                  </div>
                  <p className="text-3xs text-slate-400">
                    Press Left or Right arrow keys on your keyboard now to calibrate input.
                  </p>

                  <div className="h-6 flex items-center justify-center">
                    {demoKeyPress ? (
                      <span className="text-3xs font-mono font-bold text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded border border-teal-200 animate-bounce">
                        Calibrated Input: {demoKeyPress}
                      </span>
                    ) : (
                      <span className="text-3xs font-mono text-slate-400 italic">
                        (Awaiting hardware input...)
                      </span>
                    )}
                  </div>
                </div>

              </motion.div>
            )}
            
            {/* Phase 2: Live Testing Swiper */}
            {phase === 'testing' && (
              <motion.div
                key="testing-screen"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="w-full"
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
                ) : assessmentType === 'NEOPI' || assessmentType === 'HEXACO' || assessmentType === 'PF16' || assessmentType === 'ENNEAGRAM' ? (
                  <LinearScaler
                    statement={statements[currentIndex]}
                    currentIndex={currentIndex}
                    totalCount={statements.length}
                    onAnswer={handleAnswer}
                    scaleSteps={assessmentType === 'PF16' ? '3' : '5'}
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
              </motion.div>
            )}
            
            {/* Phase 3: Results Dashboard */}
            {phase === 'results' && report && (
              <motion.div
                key="results-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <ResultsDashboard report={report} onRestart={handleRestart} />
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* Corporate Footnotes and details */}
      <footer className="bg-white border-t border-slate-200/60 py-6 px-6 text-center text-3xs font-mono text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>Hogan Psychometric Suite Framework • Confidential Client Assessment Simulation Engine</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5 text-slate-600 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> SECURE SANDBOX PIPELINE
            </span>
            <span>NO COOKIES • LOCAL STORAGE PRIVACY</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
