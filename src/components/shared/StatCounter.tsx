import React from 'react';
import { useCountUp } from '../../hooks/useCountUp';

interface StatCounterProps {
  end: number;
  suffix?: string;
  label: string;
}

export default function StatCounter({ end, suffix = "", label }: StatCounterProps) {
  const count = useCountUp(end);

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-serif font-bold text-teal mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm font-semibold text-navy/60 uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}
