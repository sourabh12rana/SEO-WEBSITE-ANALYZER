import React, { useEffect, useState } from 'react';
import { ScoreStatus } from '../types';

interface CircularScoreGaugeProps {
  score: number;
  status: ScoreStatus;
  size?: number;
  strokeWidth?: number;
  showStatusLabel?: boolean;
}

export const CircularScoreGauge: React.FC<CircularScoreGaugeProps> = ({
  score,
  status,
  size = 200,
  strokeWidth = 14,
  showStatusLabel = true,
}) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = Math.min(100, Math.max(0, score));
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setAnimatedScore(end);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [score]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Determine colors based on score status
  const getColor = (s: number) => {
    if (s >= 80) {
      return {
        gradientStart: '#10b981', // emerald-500
        gradientEnd: '#059669', // emerald-600
        badgeBg: 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20',
        textColor: 'text-emerald-600 dark:text-emerald-400',
      };
    }
    if (s >= 60) {
      return {
        gradientStart: '#f59e0b', // amber-500
        gradientEnd: '#d97706', // amber-600
        badgeBg: 'bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20',
        textColor: 'text-amber-600 dark:text-amber-400',
      };
    }
    if (s >= 40) {
      return {
        gradientStart: '#f97316', // orange-500
        gradientEnd: '#ea580c', // orange-600
        badgeBg: 'bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-500/20',
        textColor: 'text-orange-600 dark:text-orange-400',
      };
    }
    return {
      gradientStart: '#ef4444', // red-500
      gradientEnd: '#dc2626', // red-600
      badgeBg: 'bg-rose-100 dark:bg-red-500/10 text-rose-700 dark:text-red-400 border-rose-200 dark:border-red-500/20',
      textColor: 'text-rose-600 dark:text-red-400',
    };
  };

  const themeColors = getColor(score);
  const gradientId = `gauge-gradient-${score}`;

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={themeColors.gradientStart} />
              <stop offset="100%" stopColor={themeColors.gradientEnd} />
            </linearGradient>
          </defs>
          
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-slate-100 dark:text-[#1b1e2b]"
          />

          {/* Progress gauge */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={`url(#${gradientId})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
          />
        </svg>

        {/* Center score value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none">
          <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            {animatedScore}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-400 mt-0.5">
            out of 100
          </span>
        </div>
      </div>

      {/* Status Badge */}
      {showStatusLabel && (
        <div className="mt-3 text-center">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-xs ${themeColors.badgeBg}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            {status}
          </span>
        </div>
      )}
    </div>
  );
};
