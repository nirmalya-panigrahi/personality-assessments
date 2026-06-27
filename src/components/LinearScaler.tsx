/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Keyboard, Activity, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { HpiStatement } from '../types';

interface LinearScalerProps {
  statement: any; // Allow HpiStatement or Facet5Statement
  currentIndex: number;
  totalCount: number;
  onAnswer: (likertValue: number, latencyMs: number) => void;
  scaleSteps?: '3' | '5' | '0';
}

export default function LinearScaler({
  statement,
  currentIndex,
  totalCount,
  onAnswer,
  scaleSteps = '5',
}: LinearScalerProps) {
  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [activeKey, setActiveKey] = useState<number | null>(null);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  // Continuous slider state for scaleSteps === '0'
  const trackRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState<number | null>(null);
  const [pixelValue, setPixelValue] = useState<number | null>(null);
  const [trackWidth, setTrackWidth] = useState<number>(500);

  // Timing engine
  const startTimeRef = useRef<number>(performance.now());

  // Reset timer on statement change
  useEffect(() => {
    startTimeRef.current = performance.now();
    setSelectedValue(null);
    setActiveKey(null);
    setDirection(null);
    setSliderPos(null);
    setPixelValue(null);
  }, [statement.id]);

  // Track resizing for continuous slider
  useEffect(() => {
    if (scaleSteps === '0' && trackRef.current) {
      setTrackWidth(Math.round(trackRef.current.offsetWidth));
      
      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          setTrackWidth(Math.round(entry.contentRect.width));
        }
      });
      resizeObserver.observe(trackRef.current);
      return () => resizeObserver.disconnect();
    }
  }, [scaleSteps, statement.id]);

  const handleInteraction = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const rawX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const pct = rawX / rect.width;
    setPixelValue(Math.round(rawX));
    setSliderPos(pct * 100);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    handleInteraction(e.clientX);
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      handleInteraction(moveEvent.clientX);
    };
    
    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleInteraction(e.touches[0].clientX);
    
    const handleTouchMove = (moveEvent: TouchEvent) => {
      handleInteraction(moveEvent.touches[0].clientX);
    };
    
    const handleTouchEnd = () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
    
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);
  };

  const handleConfirm = () => {
    if (sliderPos === null) return;
    const endTime = performance.now();
    const latency = Math.round(endTime - startTimeRef.current);
    onAnswer(Math.round(sliderPos), latency);
  };

  // Keyboard controls: 1-5 or 1-3 select directly, Arrow keys can also navigate, Enter to submit, or just instant trigger
  useEffect(() => {
    if (scaleSteps === '0') return; // Handled by continuous track

    const handleKeyDown = (event: KeyboardEvent) => {
      const allowedKeys = scaleSteps === '3' ? ['1', '2', '3'] : ['1', '2', '3', '4', '5'];
      if (allowedKeys.includes(event.key)) {
        event.preventDefault();
        const value = parseInt(event.key);
        setActiveKey(value);
        triggerAnswer(value);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const allowedKeys = scaleSteps === '3' ? ['1', '2', '3'] : ['1', '2', '3', '4', '5'];
      if (allowedKeys.includes(event.key)) {
        setActiveKey(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [statement, onAnswer, scaleSteps, selectedValue]);

  const triggerAnswer = (value: number) => {
    if (selectedValue !== null) return; // Prevent double trigger
    
    const endTime = performance.now();
    const latency = Math.round(endTime - startTimeRef.current);
    
    setSelectedValue(value);
    const midPoint = scaleSteps === '3' ? 2 : 3;
    setDirection(value >= midPoint ? 'right' : 'left');
    
    setTimeout(() => {
      onAnswer(value, latency);
    }, 220);
  };

  // Percent completed
  const progressPercent = Math.round((currentIndex / totalCount) * 100);

  // Card motion transition variants
  const cardVariants = {
    enter: (dir: 'left' | 'right' | null) => ({
      x: dir === 'right' ? 300 : dir === 'left' ? -300 : 0,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 30
      }
    },
    exit: (dir: 'left' | 'right' | null) => ({
      x: dir === 'right' ? 400 : dir === 'left' ? -400 : 0,
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.15,
        ease: 'easeIn'
      }
    })
  };

  const scaleOptions = scaleSteps === '3' ? [
    { value: 1, label: "Disagree", color: "bg-red-50 border-red-200 text-red-700 hover:border-red-400 active:bg-red-100", activeBg: "bg-red-500 text-white border-red-600 ring-2 ring-red-500/30" },
    { value: 2, label: "In-Between", color: "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-400 active:bg-slate-100", activeBg: "bg-slate-500 text-white border-slate-600 ring-2 ring-slate-500/30" },
    { value: 3, label: "Agree", color: "bg-emerald-50 border-emerald-200 text-emerald-700 hover:border-emerald-400 active:bg-emerald-100", activeBg: "bg-emerald-500 text-white border-emerald-600 ring-2 ring-emerald-500/30" },
  ] : [
    { value: 1, label: "Strongly Disagree", color: "bg-red-50 border-red-200 text-red-700 hover:border-red-400 active:bg-red-100", activeBg: "bg-red-500 text-white border-red-600 ring-2 ring-red-500/30" },
    { value: 2, label: "Disagree", color: "bg-orange-50 border-orange-200 text-orange-700 hover:border-orange-400 active:bg-orange-100", activeBg: "bg-orange-500 text-white border-orange-600 ring-2 ring-orange-500/30" },
    { value: 3, label: "Neutral", color: "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-400 active:bg-slate-100", activeBg: "bg-slate-500 text-white border-slate-600 ring-2 ring-slate-500/30" },
    { value: 4, label: "Agree", color: "bg-emerald-50 border-emerald-200 text-emerald-700 hover:border-emerald-400 active:bg-emerald-100", activeBg: "bg-emerald-500 text-white border-emerald-600 ring-2 ring-emerald-500/30" },
    { value: 5, label: "Strongly Agree", color: "bg-teal-50 border-teal-200 text-teal-700 hover:border-teal-400 active:bg-teal-100", activeBg: "bg-teal-500 text-white border-teal-600 ring-2 ring-teal-500/30" },
  ];

  return (
    <div id="linear-scaler-container" className="flex flex-col items-center w-full max-w-2xl mx-auto px-4 py-6">
      
      {/* Header and Progress Meter */}
      <div id="scaler-progress-section" className="w-full mb-8">
        <div className="flex justify-between items-center text-xs font-mono text-slate-500 mb-2">
          <span className="flex items-center gap-1.5 font-medium text-indigo-600">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            {scaleSteps === '3' ? 'LIVE 16PF METRICS CAPTURE' : scaleSteps === '0' ? 'LIVE FACET5 CONTINOUS METRICS CAPTURE' : 'LIVE PSYCHOMETRIC METRICS CAPTURE'}
          </span>
          <span>{currentIndex + 1} of {totalCount} ({progressPercent}%)</span>
        </div>
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-indigo-500 to-teal-500"
            initial={{ width: `${progressPercent}%` }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
      </div>

      {/* Statement Card */}
      <div id="scaler-card-stage" className={`relative w-full ${scaleSteps === '0' ? 'h-auto py-6 min-h-[220px]' : 'h-[320px] sm:h-[280px]'} flex items-center justify-center mb-8`}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={statement.id}
            custom={direction}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute w-full h-full bg-white rounded-2xl border border-slate-100 shadow-xl p-8 flex flex-col justify-between cursor-default select-none group"
          >
            {/* Top metadata */}
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <span className="text-xs font-mono text-indigo-500 uppercase tracking-widest font-semibold">
                DOMAIN: {statement.scale}
              </span>
              <span className="text-xs bg-indigo-50 text-indigo-600 font-mono px-2 py-0.5 rounded font-medium">
                FACTOR: {statement.subscale}
              </span>
            </div>

            {/* Core statement content */}
            <div className="my-auto py-4 text-center">
              {scaleSteps === '0' ? (
                /* Semantic Differentialpoles boundary layout wrapper */
                <div className="flex flex-col md:flex-row items-stretch justify-between gap-6 w-full text-left md:text-center">
                  <div className="w-full md:w-5/12 text-left md:text-right border-r-0 md:border-r border-slate-100 pr-0 md:pr-6 flex flex-col justify-center">
                    <span className="text-4xs font-mono font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded border border-red-100 uppercase tracking-wider block mb-2 w-max ml-0 md:ml-auto">
                      LEFT POLE
                    </span>
                    <p className="text-sm sm:text-base font-sans text-slate-700 font-medium leading-relaxed">
                      {statement.leftPole}
                    </p>
                  </div>
                  
                  <div className="w-full md:w-2/12 flex items-center justify-center py-2 md:py-0">
                    <span className="text-xs font-mono bg-slate-100 text-slate-400 font-bold px-2 py-1 rounded-full uppercase tracking-widest border border-slate-200">
                      VS
                    </span>
                  </div>

                  <div className="w-full md:w-5/12 text-left border-l-0 md:border-l border-slate-100 pl-0 md:pl-6 flex flex-col justify-center">
                    <span className="text-4xs font-mono font-bold text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded border border-teal-100 uppercase tracking-wider block mb-2 w-max">
                      RIGHT POLE
                    </span>
                    <p className="text-sm sm:text-base font-sans text-slate-700 font-medium leading-relaxed">
                      {statement.rightPole}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xl sm:text-2xl font-serif text-slate-800 font-medium tracking-tight leading-relaxed">
                  "{statement.text}"
                </p>
              )}
            </div>

            {/* Bottom info */}
            <div className="flex justify-center text-xs font-mono text-slate-400 pt-3 border-t border-slate-50">
              <span className="flex items-center gap-1">
                {scaleSteps === '0' 
                  ? "Calibrate the slider track to represent your perfect behavioral balance."
                  : `Choose a response level from 1 to ${scaleSteps === '3' ? '3' : '5'} to proceed.`}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Option Buttons or Continuous Track */}
      {scaleSteps === '0' ? (
        <div className="w-full flex flex-col items-center gap-6">
          {/* Continuous Slider Wrapper */}
          <div className="w-full bg-white border border-slate-200/80 rounded-2xl p-6 shadow-md flex flex-col gap-5">
            <div className="flex justify-between text-4xs font-mono text-slate-400 tracking-wider">
              <span>100% LEFT POLE BIAS</span>
              <span>BALANCED CENTER</span>
              <span>100% RIGHT POLE BIAS</span>
            </div>

            {/* The continuous, un-ruled horizontal slider line */}
            <div 
              ref={trackRef}
              id="facet5-slider-track"
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
              className="relative w-full h-3 bg-slate-100 border border-slate-200/80 rounded-full cursor-crosshair select-none"
            >
              {/* Colored active fill */}
              {sliderPos !== null && (
                <div 
                  className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-red-500/20 via-slate-400/20 to-teal-500/20 rounded-full"
                  style={{ width: `${sliderPos}%` }}
                />
              )}

              {/* Thumb (Raw point tracker) */}
              {sliderPos !== null && (
                <div 
                  id="facet5-slider-thumb"
                  className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-indigo-600 rounded-full border-2 border-white shadow-lg cursor-grab active:cursor-grabbing flex items-center justify-center"
                  style={{ left: `calc(${sliderPos}% - 10px)` }}
                >
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                </div>
              )}
            </div>

            {/* Real-time coordinates & point tracker feedback */}
            <div className="flex justify-between items-center text-xs font-mono border-t border-slate-50 pt-4 mt-1">
              <span className="text-slate-400 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                PIXEL-COORDINATE TELEMETRY:
              </span>
              {sliderPos !== null ? (
                <span className="font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-lg">
                  X: <span className="text-slate-800 font-mono">{pixelValue}px</span> / {trackWidth}px <span className="text-indigo-400">({sliderPos.toFixed(1)}%)</span>
                </span>
              ) : (
                <span className="text-slate-400 animate-pulse">Click or drag along track to select placement</span>
              )}
            </div>
          </div>

          {/* Confirm & Proceed Button */}
          <button
            id="btn-confirm-facet5-placement"
            disabled={sliderPos === null}
            onClick={handleConfirm}
            className={`w-full py-3.5 rounded-xl font-medium shadow-sm transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer ${
              sliderPos === null 
                ? "bg-slate-200 text-slate-400 cursor-not-allowed" 
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            <Check className="w-4 h-4" />
            Confirm Placement & Proceed
          </button>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center gap-6">
          <div className={`w-full grid ${scaleSteps === '3' ? 'grid-cols-3' : 'grid-cols-5'} gap-2 sm:gap-3`}>
            {scaleOptions.map((opt) => {
              const isSelected = selectedValue === opt.value;
              const isKeyActive = activeKey === opt.value;
              return (
                <button
                  key={opt.value}
                  id={`likert-btn-${opt.value}`}
                  onClick={() => triggerAnswer(opt.value)}
                  className={`flex flex-col items-center justify-between p-3 sm:p-4 rounded-xl border bg-white transition-all duration-150 cursor-pointer shadow-sm active:scale-95 ${
                    isSelected || isKeyActive
                      ? opt.activeBg
                      : opt.color
                  }`}
                >
                  <div className="text-base sm:text-lg font-bold font-mono">{opt.value}</div>
                  <div className="text-4xs sm:text-2xs font-semibold uppercase tracking-wider text-center mt-2 leading-tight select-none">
                    {opt.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Keyboard Short-cuts info */}
          <div className="flex flex-col items-center bg-slate-100/80 border border-slate-200/50 rounded-xl px-5 py-3 w-full">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-1.5">
              <Keyboard className="w-3.5 h-3.5" />
              DIRECT KEYBOARD SELECTION ENABLED
            </div>
            <div className="flex justify-center items-center gap-2 sm:gap-4 flex-wrap text-2xs font-mono text-slate-500">
              {scaleOptions.map((opt) => (
                <span key={opt.value} className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-slate-300 bg-white font-bold text-slate-700 shadow-sm text-3xs">
                    {opt.value}
                  </kbd>
                  <span>{opt.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
