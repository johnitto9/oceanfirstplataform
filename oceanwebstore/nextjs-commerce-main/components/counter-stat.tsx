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
  // Extract numeric part and preserve everything before/after (including digits like "/7")
  const numericMatch = value.match(/\d+/);
  let numericValue = 0;
  let prefix = '';
  let suffix = '';

  if (numericMatch && numericMatch.index !== undefined) {
    numericValue = parseInt(numericMatch[0], 10);
    prefix = value.slice(0, numericMatch.index);
    suffix = value.slice(numericMatch.index + numericMatch[0].length);
  } else {
    prefix = value;
  }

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
