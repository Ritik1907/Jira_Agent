
'use client';

import React from 'react';

interface CountdownCircleProps {
  timeLeft: number;
  totalTime: number;
}

export function CountdownCircle({ timeLeft, totalTime }: CountdownCircleProps) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const progress = (timeLeft / totalTime);
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative h-12 w-12">
      <svg className="absolute top-0 left-0 h-full w-full" viewBox="0 0 44 44">
        <circle
          className="text-muted"
          stroke="currentColor"
          strokeWidth="4"
          fill="transparent"
          r={radius}
          cx="22"
          cy="22"
        />
        <circle
          className="text-primary transition-all duration-1000 ease-linear"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="22"
          cy="22"
          transform="rotate(-90 22 22)"
        />
      </svg>
      <div className="absolute top-0 left-0 flex h-full w-full items-center justify-center">
        <span className="text-sm font-semibold">{timeLeft}</span>
      </div>
    </div>
  );
}
