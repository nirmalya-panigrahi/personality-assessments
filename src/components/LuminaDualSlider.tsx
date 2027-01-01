/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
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

  const leftTrackRef = useRef<HTMLDivElement>(null);
  const rightTrackRef = useRef<HTMLDivElement>(null);
  const [leftPixel, setLeftPixel] = useState<number>(150);
  const [rightPixel, setRightPixel] = useState<number>(150);
  const startTimeRef = useRef<number>(performance.now());

  useEffect(() => {
    startTimeRef.current = performance.now();
    setLeftValue(50);
    setRightValue(50);
  }, [statement.id]);

  useEffect(() => {
    const updatePixels = () => {
      if (leftTrackRef.current) {
        const width = leftTrackRef.current.offsetWidth || 300;
        setLeftPixel(Math.round((leftValue / 100) * width));
        setRightPixel(Math.round((rightValue / 100) * width));
      }
    };

    updatePixels();
    const observer = new ResizeObserver(updatePixels);
    if (leftTrackRef.current) observer.observe(leftTrackRef.current);
    window.addEventListener('resize', updatePixels);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePixels);
    };
  }, [statement.id, leftValue, rightValue]);

  const updateFromClientX = (
    ref: React.RefObject<HTMLDivElement | null>,
    clientX: number,
    setVal: (v: number) => void,
    setPx: (px: number) => void
  ) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const rawX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setVal(Math.round((rawX / rect.width) * 100));
    setPx(Math.round(rawX));
  };

  const bindDrag = (
    ref: React.RefObject<HTMLDivElement | null>,
    setVal: (v: number) => void,
    setPx: (px: number) => void
  ) => ({
    onMouseDown: (e: React.MouseEvent) => {
      updateFromClientX(ref, e.clientX, setVal, setPx);
      const onMove = (ev: MouseEvent) => updateFromClientX(ref, ev.clientX, setVal, setPx);
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    onTouchStart: (e: React.TouchEvent) => {
      updateFromClientX(ref, e.touches[0].clientX, setVal, setPx);
      const onMove = (ev: TouchEvent) => updateFromClientX(ref, ev.touches[0].clientX, setVal, setPx);
      const onEnd = () => {
        window.removeEventListener('touchmove', onMove);
        window.removeEventListener('touchend', onEnd);
      };
      window.addEventListener('touchmove', onMove);
      window.addEventListener('touchend', onEnd);
    },
  });

  const handleConfirm = () => {
    const latency = Math.round(performance.now() - startTimeRef.current);
    onAnswer(leftValue, rightValue, latency);
  };

  const progressPercent = Math.round((currentIndex / totalCount) * 100);

  return (
    <div id="lumina-scaler-container" className="w-full max-w-2xl mx-auto px-4 space-y-6">
      {/* Progress */}
      <div id="lumina-progress-section" className="space-y-2">
        <div className="flex justify-between items-baseline text-xs font-mono text-slate-600 tabular-nums">
          <span className="font-medium text-slate-900">Lumina Spark</span>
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
      <div id="lumina-card-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={statement.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.14 }}
            className="bg-white rounded-lg border border-slate-200 p-6 space-y-5"
          >
            <div className="space-y-1 border-b border-slate-100 pb-4">
              <div className="text-xs font-mono text-slate-500">{statement.scale}</div>
              <p className="text-sm text-slate-700 leading-relaxed">{statement.context}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left trait */}
              <div className="space-y-3 md:pr-6 md:border-r md:border-slate-200">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900">{statement.leftSubscale}</span>
                  <span className="text-xs font-mono tabular-nums text-teal-700 font-semibold">
                    {leftValue}%
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{statement.leftText}</p>
                <div className="pt-1 space-y-1.5">
                  <div
                    ref={leftTrackRef}
                    {...bindDrag(leftTrackRef, setLeftValue, setLeftPixel)}
                    className="relative w-full h-2.5 bg-slate-100 border border-slate-300 rounded-full cursor-crosshair select-none"
                  >
                    <div
                      className="absolute top-0 bottom-0 left-0 bg-teal-600 rounded-full"
                      style={{ width: `${leftValue}%` }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-teal-700 rounded-full shadow-sm cursor-grab active:cursor-grabbing"
                      style={{ left: `calc(${leftValue}% - 8px)` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                    <span>0%</span>
                    <span>{leftPixel} px</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>

              {/* Right trait */}
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900">{statement.rightSubscale}</span>
                  <span className="text-xs font-mono tabular-nums text-slate-900 font-semibold">
                    {rightValue}%
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{statement.rightText}</p>
                <div className="pt-1 space-y-1.5">
                  <div
                    ref={rightTrackRef}
                    {...bindDrag(rightTrackRef, setRightValue, setRightPixel)}
                    className="relative w-full h-2.5 bg-slate-100 border border-slate-300 rounded-full cursor-crosshair select-none"
                  >
                    <div
                      className="absolute top-0 bottom-0 left-0 bg-slate-900 rounded-full"
                      style={{ width: `${rightValue}%` }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-slate-900 rounded-full shadow-sm cursor-grab active:cursor-grabbing"
                      style={{ left: `calc(${rightValue}% - 8px)` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                    <span>0%</span>
                    <span>{rightPixel} px</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Rate both traits independently; scores do not need to sum to 100%.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        id="btn-confirm-lumina-placement"
        type="button"
        onClick={handleConfirm}
        className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <Check className="w-4 h-4" />
        Confirm and continue
      </button>
    </div>
  );
}
