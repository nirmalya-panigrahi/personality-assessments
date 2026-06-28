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
import { Compass } from 'lucide-react';

interface AssessmentInfo {
  type: 'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM' | 'BELBIN' | 'MBTI';
  id: string;
  badge: string;
  badgeColor: string;
  borderColor: string;
  items: string;
  icon: string;
  title: string;
  desc: string;
  btnColor: string;
  btnText: string;
}

const ASSESSMENT_CARDS: AssessmentInfo[] = [
  {
    type: 'HPI',
    id: 'btn-initiate-hpi',
    badge: 'Bright-Side Potential',
    badgeColor: 'text-teal-600 bg-teal-50 border-teal-100',
    borderColor: 'border-t-teal-500',
    items: '200 Items',
    icon: 'UserCheck',
    title: 'HPI (Personality Inventory)',
    desc: 'Assesses everyday characteristics that shape how you work, lead, and collaborate.',
    btnColor: 'bg-teal-600 hover:bg-teal-700',
    btnText: 'Begin HPI'
  },
  {
    type: 'HDS',
    id: 'btn-initiate-hds',
    badge: 'Stress & Career Derailers',
    badgeColor: 'text-rose-600 bg-rose-50 border-rose-100',
    borderColor: 'border-t-rose-500',
    items: '168 Items',
    icon: 'AlertOctagon',
    title: 'HDS (Development Survey)',
    desc: 'Identifies behavioral blind spots and risk factors that emerge under stress.',
    btnColor: 'bg-rose-600 hover:bg-rose-700',
    btnText: 'Begin HDS'
  },
  {
    type: 'MVPI',
    id: 'btn-initiate-mvpi',
    badge: 'Motive Drivers & Values',
    badgeColor: 'text-amber-600 bg-amber-50 border-amber-100',
    borderColor: 'border-t-amber-500',
    items: '80 Items',
    icon: 'Layers',
    title: 'MVPI (Motives & Values)',
    desc: 'Evaluates core drivers and values that determine ideal team alignment.',
    btnColor: 'bg-amber-600 hover:bg-amber-700',
    btnText: 'Begin MVPI'
  },
  {
    type: 'NEOPI',
    id: 'btn-initiate-neopi',
    badge: 'Five-Factor Personality',
    badgeColor: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    borderColor: 'border-t-indigo-500',
    items: '240 Items',
    icon: 'TrendingUp',
    title: 'NEO-PI-3 (Big Five)',
    desc: 'Comprehensive mapping of five core domains and 30 distinct sub-facets.',
    btnColor: 'bg-indigo-600 hover:bg-indigo-700',
    btnText: 'Begin NEO-PI-3'
  },
  {
    type: 'HEXACO',
    id: 'btn-initiate-hexaco',
    badge: 'Six-Factor Personality',
    badgeColor: 'text-violet-600 bg-violet-50 border-violet-100',
    borderColor: 'border-t-violet-500',
    items: '48 Items',
    icon: 'Compass',
    title: 'HEXACO-PI-R',
    desc: 'Measures standard Big Five traits with an additional Honesty-Humility factor.',
    btnColor: 'bg-violet-600 hover:bg-violet-700',
    btnText: 'Begin HEXACO'
  },
  {
    type: 'SAVILLE',
    id: 'btn-initiate-saville',
    badge: 'Professional Styles',
    badgeColor: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    borderColor: 'border-t-indigo-600',
    items: '16 Items (Dual)',
    icon: 'Compass',
    title: 'Saville Wave',
    desc: 'Analyzes professional behavior using combined ratings and forced-choice ties.',
    btnColor: 'bg-indigo-600 hover:bg-indigo-700',
    btnText: 'Begin Saville'
  },
  {
    type: 'PF16',
    id: 'btn-initiate-pf16',
    badge: 'Primary Traits & Factors',
    badgeColor: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    borderColor: 'border-t-emerald-500',
    items: '16 Items',
    icon: 'UserCheck',
    title: '16PF Assessment',
    desc: 'Measures 16 primary personality factors based on Cattell’s classic model.',
    btnColor: 'bg-emerald-600 hover:bg-emerald-700',
    btnText: 'Begin 16PF'
  },
  {
    type: 'CPI',
    id: 'btn-initiate-cpi',
    badge: 'Leadership Dynamics',
    badgeColor: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    borderColor: 'border-t-indigo-500',
    items: '260 Items (Triage)',
    icon: 'UserCheck',
    title: 'California Psych (CPI)',
    desc: 'Assesses interpersonal effectiveness and leadership capacity via rapid triage.',
    btnColor: 'bg-indigo-500 hover:bg-indigo-600',
    btnText: 'Begin CPI'
  },
  {
    type: 'OPQ32',
    id: 'btn-initiate-opq32',
    badge: 'Occupational Styles',
    badgeColor: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    borderColor: 'border-t-indigo-600',
    items: '8 Blocks (Ipsative)',
    icon: 'Briefcase',
    title: 'OPQ32 Personality',
    desc: 'Maps professional behavior patterns using ipsative forced-choice blocks.',
    btnColor: 'bg-indigo-600 hover:bg-indigo-700',
    btnText: 'Begin OPQ32'
  },
  {
    type: 'BIRKMAN',
    id: 'btn-initiate-birkman',
    badge: 'Dual-Perspective',
    badgeColor: 'text-amber-600 bg-amber-50 border-amber-100',
    borderColor: 'border-t-amber-500',
    items: '10 Items (Triage)',
    icon: 'UserCheck',
    title: 'Birkman Method',
    desc: 'Contrast typical actions with core relational and managerial expectations.',
    btnColor: 'bg-amber-500 hover:bg-amber-600',
    btnText: 'Begin Birkman'
  },
  {
    type: 'FACET5',
    id: 'btn-initiate-facet5',
    badge: 'Continuous Differential',
    badgeColor: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    borderColor: 'border-t-indigo-600',
    items: '8 Items (Slider)',
    icon: 'Activity',
    title: 'Facet5 Personality',
    desc: 'Evaluates core personality dimensions using a high-precision continuous slider.',
    btnColor: 'bg-indigo-600 hover:bg-indigo-700',
    btnText: 'Begin Facet5'
  },
  {
    type: 'LUMINA',
    id: 'btn-initiate-lumina',
    badge: 'Co-Presence Aspect',
    badgeColor: 'text-pink-600 bg-pink-50 border-pink-100',
    borderColor: 'border-t-pink-500',
    items: '8 Dual Items',
    icon: 'Layers',
    title: 'Lumina Spark',
    desc: 'Measures opposing behavioral facets simultaneously using parallel dual sliders.',
    btnColor: 'bg-pink-600 hover:bg-pink-700',
    btnText: 'Begin Lumina'
  },
  {
    type: 'ENNEAGRAM',
    id: 'btn-initiate-enneagram',
    badge: 'Core Drivers',
    badgeColor: 'text-violet-600 bg-violet-50 border-violet-100',
    borderColor: 'border-t-violet-500',
    items: '18 Items',
    icon: 'Compass',
    title: 'Enneagram (Corporate)',
    desc: 'Unveils subconscious professional motivations across 9 classic archetypes.',
    btnColor: 'bg-violet-600 hover:bg-violet-700',
    btnText: 'Begin Enneagram'
  },
  {
    type: 'BELBIN',
    id: 'btn-initiate-belbin',
    badge: 'Team Dynamics',
    badgeColor: 'text-amber-600 bg-amber-50 border-amber-100',
    borderColor: 'border-t-amber-500',
    items: '3 Sets (Pool)',
    icon: 'Compass',
    title: 'Belbin Team Roles',
    desc: 'Evaluates role-based strengths using an interactive 10-point allocation pool.',
    btnColor: 'bg-amber-600 hover:bg-amber-700',
    btnText: 'Begin Belbin'
  },
  {
    type: 'MBTI',
    id: 'btn-initiate-mbti',
    badge: 'Cognitive Archetype',
    badgeColor: 'text-teal-600 bg-teal-50 border-teal-100',
    borderColor: 'border-t-teal-500',
    items: '16 Scenarios',
    icon: 'Compass',
    title: 'MBTI Typology',
    desc: 'Reveals cognitive style profiles through simple, everyday professional scenarios.',
    btnColor: 'bg-teal-600 hover:bg-teal-700',
    btnText: 'Begin MBTI'
  }
];

const getIconComponent = (iconName: string, borderColor: string) => {
  const colorClass = borderColor.replace('border-t-', 'text-');
  switch (iconName) {
    case 'UserCheck': return <UserCheck className={`w-3.5 h-3.5 ${colorClass}`} />;
    case 'AlertOctagon': return <AlertOctagon className={`w-3.5 h-3.5 text-rose-500 animate-pulse`} />;
    case 'Layers': return <Layers className={`w-3.5 h-3.5 ${colorClass}`} />;
    case 'TrendingUp': return <TrendingUp className={`w-3.5 h-3.5 ${colorClass}`} />;
    case 'Compass': return <Compass className={`w-3.5 h-3.5 ${colorClass}`} />;
    case 'Briefcase': return <Briefcase className={`w-3.5 h-3.5 ${colorClass}`} />;
    case 'Activity': return <Activity className={`w-3.5 h-3.5 ${colorClass}`} />;
    default: return <UserCheck className={`w-3.5 h-3.5 ${colorClass}`} />;
  }
};

export default function App() {
  const [phase, setPhase] = useState<'welcome' | 'testing' | 'results'>('welcome');
  const [assessmentType, setAssessmentType] = useState<'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM' | 'BELBIN' | 'MBTI'>('HPI');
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
    assessmentType === 'ENNEAGRAM' ? ENNEAGRAM_STATEMENTS :
    assessmentType === 'BELBIN' ? (BELBIN_STATEMENTS as any) :
    MBTI_STATEMENTS;

  const currentBelbinSet = assessmentType === 'BELBIN' 
    ? BELBIN_STATEMENTS.filter(s => s.setId === (currentIndex + 1)) 
    : [];

  const handleStartAssessment = (type: 'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM' | 'BELBIN' | 'MBTI') => {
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

  const handleBelbinAnswer = (allocations: Record<number, number>, latencyMs: number) => {
    // Convert allocations (statementId -> points) to UserResponses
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
      const finalReport = calculateScores(nextResponses, 'BELBIN');
      setReport(finalReport);
      setPhase('results');
    }
  };

  const handleSimulateComplete = (mockResponses: UserResponse[], type: 'HPI' | 'HDS' | 'MVPI' | 'NEOPI' | 'HEXACO' | 'SAVILLE' | 'PF16' | 'CPI' | 'OPQ32' | 'BIRKMAN' | 'FACET5' | 'LUMINA' | 'ENNEAGRAM' | 'BELBIN' | 'MBTI') => {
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
      {phase !== 'welcome' && (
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
      )}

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
                className="max-w-7xl mx-auto px-4 space-y-8"
              >
                {/* Hero Headline */}
                <div className="text-center space-y-2 relative">
                  <div className="absolute top-0 right-0 sm:block hidden">
                    <button
                      onClick={() => setShowDevConsole(prev => !prev)}
                      className="text-[10px] font-mono px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg border border-slate-200/80 flex items-center gap-1 cursor-pointer active:scale-95 transition"
                    >
                      <Cpu className="w-3 h-3" />
                      {showDevConsole ? "Hide Demo Console" : "Demo Console"}
                    </button>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 font-semibold tracking-tight">
                    Psychometric Assessment Suites
                  </h2>
                  <p className="text-slate-500 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
                    Select an assessment below to evaluate traits, team dynamics, values, and behavioral characteristics.
                  </p>

                  <div className="sm:hidden flex justify-center pt-1">
                    <button
                      onClick={() => setShowDevConsole(prev => !prev)}
                      className="text-[10px] font-mono px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg border border-slate-200/80 flex items-center gap-1 cursor-pointer active:scale-95 transition"
                    >
                      <Cpu className="w-3 h-3" />
                      {showDevConsole ? "Hide Demo Console" : "Demo Console"}
                    </button>
                  </div>
                </div>

                {/* SLIM, HIGHER DENSITY GRID OF 15 CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-w-7xl mx-auto">
                  {ASSESSMENT_CARDS.map(card => (
                    <div
                      key={card.type}
                      className={`bg-white border-t-4 ${card.borderColor} border border-slate-200/80 rounded-xl shadow-sm hover:shadow transition-all duration-200 p-4 flex flex-col justify-between space-y-3`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className={`text-[9px] font-mono font-bold ${card.badgeColor} px-1.5 py-0.5 rounded border uppercase tracking-wider truncate max-w-[70%]`}>
                            {card.badge}
                          </span>
                          <span className="text-[9px] font-mono text-slate-400 shrink-0">
                            {card.items}
                          </span>
                        </div>
                        
                        <div>
                          <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 leading-tight">
                            {getIconComponent(card.icon, card.borderColor)}
                            {card.title}
                          </h3>
                          <p className="text-[10px] text-slate-500 mt-1 leading-snug">
                            {card.desc}
                          </p>
                        </div>
                      </div>

                      <button
                        id={card.id}
                        onClick={() => handleStartAssessment(card.type)}
                        className="w-full inline-flex items-center justify-center gap-1 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium shadow-sm transition cursor-pointer text-[10px]"
                      >
                        <Play className="w-2.5 h-2.5 fill-white text-white" />
                        {card.btnText}
                      </button>
                    </div>
                  ))}
                </div>

                {/* Key indicators and practice calibration */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto pt-4">
                  <div className="flex items-start gap-3 p-3 bg-white border border-slate-200/60 rounded-xl">
                    <Keyboard className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-medium text-slate-800 text-2xs">Rapid Triage</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Use Arrow Keys (← / →) for rapid answers.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-white border border-slate-200/60 rounded-xl">
                    <Activity className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-medium text-slate-800 text-2xs">Timing Metrics</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Measures millisecond latency variations.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-white border border-slate-200/60 rounded-xl">
                    <Clock className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-medium text-slate-800 text-2xs">No Backtracking</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Captures subconscious professional intuition.</p>
                    </div>
                  </div>

                  {/* Integrated Calibrator widget */}
                  <div className="flex items-center justify-center p-3 bg-slate-100/60 border border-slate-200/60 rounded-xl text-center">
                    <div className="space-y-1 w-full">
                      <div className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                        Input Calibrator
                      </div>
                      <div className="h-4 flex items-center justify-center">
                        {demoKeyPress ? (
                          <span className="text-[9px] font-mono font-bold text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded border border-teal-200 animate-bounce">
                            Received: {demoKeyPress}
                          </span>
                        ) : (
                          <span className="text-[9px] text-slate-400 italic">
                            Press Left/Right Arrow to calibrate
                          </span>
                        )}
                      </div>
                    </div>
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
                ) : assessmentType === 'NEOPI' || assessmentType === 'HEXACO' || assessmentType === 'PF16' || assessmentType === 'ENNEAGRAM' || assessmentType === 'MBTI' ? (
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
      {phase !== 'welcome' && (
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
      )}

    </div>
  );
}
