'use client';

import CountUp from 'react-countup';

type CounterStatProps = {
  value: string;
  label: string;
};

export default function CounterStat({
  value,
  label,
  className = 'min-w-[120px] text-center',
  valueClass = 'text-3xl font-black text-white',
  labelClass = 'mt-1 text-xs uppercase tracking-wide text-white/80'
}: CounterStatProps & { className?: string; valueClass?: string; labelClass?: string }) {
  // Extract numeric part and suffix (e.g., "+480" -> 480 and "+", "72hs" -> 72 and "hs")
  const numericMatch = value.match(/\d+/);
  const numericValue = numericMatch ? parseInt(numericMatch[0], 10) : 0;
  const prefix = value.match(/^[^\d]+/)?.[0] || '';
  const suffix = value.match(/[^\d]+$/)?.[0] || '';

  return (
    <div className={className}>
      <p className={valueClass}>
        {prefix}
        <CountUp end={numericValue} duration={2.5} separator="," enableScrollSpy scrollSpyOnce />
        {suffix}
      </p>
      <p className={labelClass}>{label}</p>
    </div>
  );
}
