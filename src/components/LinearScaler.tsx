/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';

interface LinearScalerProps {
  statement: any;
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
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  // Continuous slider state for scaleSteps === '0' (Facet5)
  const trackRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState<number | null>(null);
  const [pixelValue, setPixelValue] = useState<number | null>(null);
  const [trackWidth, setTrackWidth] = useState<number>(500);

  const startTimeRef = useRef<number>(performance.now());

  useEffect(() => {
    startTimeRef.current = performance.now();
    setSelectedValue(null);
    setDirection(null);
    setSliderPos(null);
    setPixelValue(null);
  }, [statement.id]);

  useEffect(() => {
    if (scaleSteps === '0' && trackRef.current) {
      setTrackWidth(Math.round(trackRef.current.offsetWidth));

      const resizeObserver = new ResizeObserver(entries => {
        for (const entry of entries) {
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
    const handleMouseMove = (moveEvent: MouseEvent) => handleInteraction(moveEvent.clientX);
    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleInteraction(e.touches[0].clientX);
    const handleTouchMove = (moveEvent: TouchEvent) => handleInteraction(moveEvent.touches[0].clientX);
    const handleTouchEnd = () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);
  };

  const handleConfirm = () => {
    if (sliderPos === null) return;
    const latency = Math.round(performance.now() - startTimeRef.current);
    onAnswer(Math.round(sliderPos), latency);
  };

  const triggerAnswer = (value: number) => {
    if (selectedValue !== null) return;
    const latency = Math.round(performance.now() - startTimeRef.current);
    setSelectedValue(value);
    const midPoint = scaleSteps === '3' ? 2 : 3;
    setDirection(value >= midPoint ? 'right' : 'left');
    setTimeout(() => onAnswer(value, latency), 140);
  };

  useEffect(() => {
    if (scaleSteps === '0') return;
    const allowedKeys = scaleSteps === '3' ? ['1', '2', '3'] : ['1', '2', '3', '4', '5'];

    const handleKeyDown = (event: KeyboardEvent) => {
      if (allowedKeys.includes(event.key)) {
        event.preventDefault();
        triggerAnswer(parseInt(event.key, 10));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [statement.id, onAnswer, scaleSteps, selectedValue]);

  const progressPercent = Math.round((currentIndex / totalCount) * 100);

  const scaleOptions =
    scaleSteps === '3'
      ? [
          { value: 1, label: 'Disagree' },
          { value: 2, label: 'In-between' },
          { value: 3, label: 'Agree' },
        ]
      : [
          { value: 1, label: 'Strongly disagree' },
          { value: 2, label: 'Disagree' },
          { value: 3, label: 'Neutral' },
          { value: 4, label: 'Agree' },
          { value: 5, label: 'Strongly agree' },
        ];

  return (
    <div id="linear-scaler-container" className="w-full max-w-2xl mx-auto px-4 space-y-6">
      {/* Progress */}
      <div id="scaler-progress-section" className="space-y-2">
        <div className="flex justify-between items-baseline text-xs font-mono text-slate-600 tabular-nums">
          <span className="font-medium text-slate-900">
            {scaleSteps === '0' ? 'Continuous rating' : scaleSteps === '3' ? '3-point scale' : '5-point scale'}
          </span>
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
      </div>

      {/* Statement surface */}
      <div id="scaler-card-stage" className="min-h-[240px] flex items-stretch">
        <AnimatePresence mode="wait">
          <motion.div
            key={statement.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction === 'left' ? -20 : 20 }}
            transition={{ duration: 0.14 }}
            className="w-full bg-white rounded-lg border border-slate-200 p-6 sm:p-10 flex flex-col justify-between gap-6 select-none"
          >
            <div className="text-xs font-mono text-slate-500 flex flex-wrap items-center gap-2">
              <span>{statement.scale}</span>
              <span aria-hidden="true">·</span>
              <span>{statement.subscale}</span>
            </div>

            {scaleSteps === '0' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-2">
                <div className="space-y-1.5 md:pr-6 md:border-r md:border-slate-200">
                  <div className="text-xs font-mono text-slate-500">Left pole</div>
                  <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
                    {statement.leftPole}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-slate-500">Right pole</div>
                  <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
                    {statement.rightPole}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xl sm:text-2xl text-slate-900 font-medium leading-snug tracking-tight">
                {statement.text}
              </p>
            )}

            <div className="text-xs font-mono text-slate-400">
              {scaleSteps === '0'
                ? 'Click or drag on the track to place your response.'
                : `Select a rating from 1 to ${scaleSteps === '3' ? '3' : '5'}.`}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      {scaleSteps === '0' ? (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
            <div className="flex justify-between text-xs font-mono text-slate-500">
              <span>Left</span>
              <span>Neutral</span>
              <span>Right</span>
            </div>

            <div
              ref={trackRef}
              id="facet5-slider-track"
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
              className="relative w-full h-3 bg-slate-100 border border-slate-300 rounded-full cursor-crosshair select-none"
            >
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-slate-300" />
              {sliderPos !== null && (
                <div
                  className="absolute top-0 bottom-0 left-0 bg-slate-900/15 rounded-full"
                  style={{ width: `${sliderPos}%` }}
                />
              )}
              {sliderPos !== null && (
                <div
                  id="facet5-slider-thumb"
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 rounded-full border-2 border-white shadow cursor-grab active:cursor-grabbing"
                  style={{ left: `calc(${sliderPos}% - 8px)` }}
                />
              )}
            </div>

            <div className="flex justify-between items-center text-xs font-mono text-slate-600 tabular-nums">
              <span>Position</span>
              <span>
                {sliderPos !== null
                  ? `${sliderPos.toFixed(1)}% · ${pixelValue} / ${trackWidth} px`
                  : 'Not set'}
              </span>
            </div>
          </div>

          <button
            id="btn-confirm-facet5-placement"
            type="button"
            disabled={sliderPos === null}
            onClick={handleConfirm}
            className={`w-full py-3 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
              sliderPos === null
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
            }`}
          >
            <Check className="w-4 h-4" />
            Confirm and continue
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className={`grid ${scaleSteps === '3' ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-5'} gap-2`}>
            {scaleOptions.map(opt => {
              const isSelected = selectedValue === opt.value;
              return (
                <button
                  key={opt.value}
                  id={`likert-btn-${opt.value}`}
                  type="button"
                  onClick={() => triggerAnswer(opt.value)}
                  className={`min-h-[68px] px-2 py-3 rounded-lg border flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-900 border-slate-300 hover:border-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-base font-mono font-semibold tabular-nums">{opt.value}</span>
                  <span className={`text-[11px] leading-tight text-center ${isSelected ? 'text-slate-200' : 'text-slate-600'}`}>
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-center text-xs font-mono text-slate-500">
            Keyboard: press keys 1–{scaleSteps === '3' ? '3' : '5'}
          </p>
        </div>
      )}
    </div>
  );
}
