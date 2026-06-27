/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Check, Sliders, Info, HelpCircle } from 'lucide-react';
import { LuminaStatement } from '../types';

interface LuminaDualSliderProps {
  statement: LuminaStatement;
  currentIndex: number;
  totalCount: number;
  onAnswer: (leftValue: number, rightValue: number, latencyMs: number) => void;
}

export default function LuminaDualSlider({
  statement,
  currentIndex,
  totalCount,
  onAnswer,
}: LuminaDualSliderProps) {
  const [leftValue, setLeftValue] = useState<number>(50);
  const [rightValue, setRightValue] = useState<number>(50);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  // Track coordinates for dual sliders
  const leftTrackRef = useRef<HTMLDivElement>(null);
  const rightTrackRef = useRef<HTMLDivElement>(null);

  const [leftPixel, setLeftPixel] = useState<number>(150);
  const [rightPixel, setRightPixel] = useState<number>(150);
  const [trackWidth, setTrackWidth] = useState<number>(300);

  // Timing engine
  const startTimeRef = useRef<number>(performance.now());

  // Reset values on statement change
  useEffect(() => {
    startTimeRef.current = performance.now();
    setLeftValue(50);
    setRightValue(50);
    setDirection(null);
  }, [statement.id]);

  // Track resizing to update pixel calculations
  useEffect(() => {
    const handleResize = () => {
      if (leftTrackRef.current) {
        const width = leftTrackRef.current.offsetWidth;
        setTrackWidth(width || 300);
        setLeftPixel(Math.round((leftValue / 100) * width));
        setRightPixel(Math.round((rightValue / 100) * width));
      }
    };

    handleResize();

    const resizeObserver = new ResizeObserver(() => handleResize());
    if (leftTrackRef.current) resizeObserver.observe(leftTrackRef.current);

    window.addEventListener('resize', handleResize);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [statement.id, leftValue, rightValue]);

  const handleLeftInteraction = (clientX: number) => {
    if (!leftTrackRef.current) return;
    const rect = leftTrackRef.current.getBoundingClientRect();
    const rawX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const pct = rawX / rect.width;
    const val = Math.round(pct * 100);
    setLeftValue(val);
    setLeftPixel(Math.round(rawX));
  };

  const handleRightInteraction = (clientX: number) => {
    if (!rightTrackRef.current) return;
    const rect = rightTrackRef.current.getBoundingClientRect();
    const rawX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const pct = rawX / rect.width;
    const val = Math.round(pct * 100);
    setRightValue(val);
    setRightPixel(Math.round(rawX));
  };

  const handleLeftMouseDown = (e: React.MouseEvent) => {
    handleLeftInteraction(e.clientX);
    const handleMouseMove = (moveEvent: MouseEvent) => handleLeftInteraction(moveEvent.clientX);
    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleRightMouseDown = (e: React.MouseEvent) => {
    handleRightInteraction(e.clientX);
    const handleMouseMove = (moveEvent: MouseEvent) => handleRightInteraction(moveEvent.clientX);
    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleLeftTouchStart = (e: React.TouchEvent) => {
    handleLeftInteraction(e.touches[0].clientX);
    const handleTouchMove = (moveEvent: TouchEvent) => handleLeftInteraction(moveEvent.touches[0].clientX);
    const handleTouchEnd = () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);
  };

  const handleRightTouchStart = (e: React.TouchEvent) => {
    handleRightInteraction(e.touches[0].clientX);
    const handleTouchMove = (moveEvent: TouchEvent) => handleRightInteraction(moveEvent.touches[0].clientX);
    const handleTouchEnd = () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);
  };

  const handleConfirm = () => {
    const endTime = performance.now();
    const latency = Math.round(endTime - startTimeRef.current);
    onAnswer(leftValue, rightValue, latency);
  };

  const progressPercent = Math.round((currentIndex / totalCount) * 100);

  // Card animation variants
  const cardVariants = {
    enter: { opacity: 0, y: 15, scale: 0.98 },
    center: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', stiffness: 350, damping: 25 }
    },
    exit: { opacity: 0, y: -15, scale: 0.98, transition: { duration: 0.12 } }
  };

  return (
    <div id="lumina-scaler-container" className="flex flex-col items-center w-full max-w-2xl mx-auto px-4 py-4">
      
      {/* Header Progress Meter */}
      <div id="lumina-progress-section" className="w-full mb-6">
        <div className="flex justify-between items-center text-xs font-mono text-slate-500 mb-2">
          <span className="flex items-center gap-1.5 font-medium text-pink-600">
            <Activity className="w-3.5 h-3.5 animate-pulse text-pink-500" />
            LUMINA SPARK CO-PRESENCE TRACKER
          </span>
          <span>{currentIndex + 1} of {totalCount} ({progressPercent}%)</span>
        </div>
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-teal-500 via-pink-500 to-indigo-500"
            initial={{ width: `${progressPercent}%` }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
      </div>

      {/* Context Panel */}
      <div className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-3.5 mb-5 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
        <div className="text-2xs font-sans text-slate-600 leading-normal">
          <span className="font-bold text-slate-800">Operational Context: </span>
          {statement.context}
        </div>
      </div>

      {/* Dual Aspect Statement Card */}
      <div id="lumina-card-stage" className="relative w-full h-auto py-2 flex items-center justify-center mb-6">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={statement.id}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full bg-white rounded-2xl border border-slate-200/85 shadow-lg p-6 flex flex-col space-y-5 cursor-default select-none"
          >
            {/* Top metadata */}
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <span className="text-xs font-mono text-pink-600 uppercase tracking-widest font-semibold">
                DOMAIN: {statement.scale}
              </span>
              <span className="text-4xs bg-pink-50 text-pink-600 font-mono px-2 py-0.5 rounded border border-pink-100 font-bold uppercase tracking-wider">
                COMPETING TRAITS
              </span>
            </div>

            {/* Parallel layout bounding box for opposite behaviors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
              {/* Left Pole Box */}
              <div className="bg-gradient-to-br from-teal-50/20 to-slate-50/40 border border-teal-500/10 rounded-xl p-4 flex flex-col justify-between space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-4xs font-mono font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100 uppercase tracking-wider">
                    LEFT ASPECT: {statement.leftSubscale}
                  </span>
                  <span className="text-xs font-mono font-bold text-teal-600 bg-teal-50/50 px-2 py-0.5 rounded">
                    {leftValue}%
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-sans text-slate-700 leading-relaxed font-medium">
                  "{statement.leftText}"
                </p>
              </div>

              {/* Right Pole Box */}
              <div className="bg-gradient-to-br from-pink-50/20 to-slate-50/40 border border-pink-500/10 rounded-xl p-4 flex flex-col justify-between space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-4xs font-mono font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded border border-pink-100 uppercase tracking-wider">
                    RIGHT ASPECT: {statement.rightSubscale}
                  </span>
                  <span className="text-xs font-mono font-bold text-pink-600 bg-pink-50/50 px-2 py-0.5 rounded">
                    {rightValue}%
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-sans text-slate-700 leading-relaxed font-medium">
                  "{statement.rightText}"
                </p>
              </div>
            </div>

            {/* Micro instructions */}
            <div className="text-3xs font-mono text-slate-400 text-center flex items-center justify-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-slate-300" />
              Lumina Spark maps both; you can rate yourself high, low, or moderate on both behaviors simultaneously.
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dual Parallel Slider Bars */}
      <div className="w-full bg-white border border-slate-200/85 rounded-2xl p-6 shadow-md flex flex-col gap-6">
        
        {/* SLIDER 1: Left Behavioral Aspect */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-2xs font-mono font-bold text-teal-600 uppercase tracking-wider flex items-center gap-1">
              <Sliders className="w-3 h-3" /> Rate Level of Comfort: {statement.leftSubscale}
            </span>
            <span className="text-xs font-mono font-extrabold text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-100">
              {leftValue}% Comfort
            </span>
          </div>

          <div 
            ref={leftTrackRef}
            onMouseDown={handleLeftMouseDown}
            onTouchStart={handleLeftTouchStart}
            className="relative w-full h-3 bg-slate-100 border border-slate-200 rounded-full cursor-crosshair select-none"
          >
            <div 
              className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-teal-500/30 to-teal-500 rounded-full"
              style={{ width: `${leftValue}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-teal-600 rounded-full border-2 border-white shadow-md cursor-grab active:cursor-grabbing flex items-center justify-center transition-transform hover:scale-110"
              style={{ left: `calc(${leftValue}% - 10px)` }}
            >
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
            </div>
          </div>
          <div className="flex justify-between text-4xs font-mono text-slate-400">
            <span>NEVER DISPLAY THIS BEHAVIOR</span>
            <span>CONSTANT NATURAL COMFORT</span>
          </div>
        </div>

        {/* SLIDER 2: Right Behavioral Aspect */}
        <div className="space-y-2 border-t border-slate-100 pt-5">
          <div className="flex justify-between items-center">
            <span className="text-2xs font-mono font-bold text-pink-600 uppercase tracking-wider flex items-center gap-1">
              <Sliders className="w-3 h-3" /> Rate Level of Comfort: {statement.rightSubscale}
            </span>
            <span className="text-xs font-mono font-extrabold text-pink-600 bg-pink-50 px-2.5 py-0.5 rounded-md border border-pink-100">
              {rightValue}% Comfort
            </span>
          </div>

          <div 
            ref={rightTrackRef}
            onMouseDown={handleRightMouseDown}
            onTouchStart={handleRightTouchStart}
            className="relative w-full h-3 bg-slate-100 border border-slate-200 rounded-full cursor-crosshair select-none"
          >
            <div 
              className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-pink-500/30 to-pink-500 rounded-full"
              style={{ width: `${rightValue}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-pink-600 rounded-full border-2 border-white shadow-md cursor-grab active:cursor-grabbing flex items-center justify-center transition-transform hover:scale-110"
              style={{ left: `calc(${rightValue}% - 10px)` }}
            >
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
            </div>
          </div>
          <div className="flex justify-between text-4xs font-mono text-slate-400">
            <span>NEVER DISPLAY THIS BEHAVIOR</span>
            <span>CONSTANT NATURAL COMFORT</span>
          </div>
        </div>

        {/* Parallel Coordinate Telemetry */}
        <div className="flex justify-between items-center text-3xs font-mono border-t border-slate-100 pt-4 mt-2">
          <span className="text-slate-400 flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
            PARALLEL COORDINATES:
          </span>
          <span className="font-bold text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1 rounded-lg">
            LEFT: <span className="text-teal-600 font-mono">{leftPixel}px ({leftValue}%)</span> | RIGHT: <span className="text-pink-600 font-mono">{rightPixel}px ({rightValue}%)</span>
          </span>
        </div>
      </div>

      {/* Confirm & Proceed Button */}
      <button
        id="btn-confirm-lumina-placement"
        onClick={handleConfirm}
        className="w-full mt-5 py-3.5 bg-gradient-to-r from-teal-600 to-pink-600 hover:from-teal-700 hover:to-pink-700 text-white rounded-xl font-medium shadow-md transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer text-xs"
      >
        <Check className="w-4 h-4" />
        Confirm Comfort Levels & Proceed
      </button>

    </div>
  );
}
