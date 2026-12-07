export function OceanMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 166.24 171.11" className={className} fill="currentColor" aria-hidden="true">
      <path d="M134.52,133.54c13.73-21.21,14.54-47.1,5.94-70.23-.51-1.37-.65-2.57-.21-3.6.2-.48,8.87-5.06,15.49-11.62,14.13,25.22,14.04,55.59-.59,81.49-12.84,22.73-37.14,38.78-64.89,41.22-33.18,2.92-64.58-14.34-79.95-42.51C-6.31,97.8-2.6,60.61,19.71,34.44,45.84,3.8,90.33-3.84,125.79,16.99c-6.91,3.83-14.32,1.36-22.4,2.04,20.29,10.57,42.47,2.28,53.72-16.83,1.02-1.74,2.64-2.47,4.09-2.12,6.55,1.58,2.37,33.43-20.71,49.14-12.72,8.66-30.75-1.32-51.48-3.63-17.14-1.91-34.17.21-48.83,9.04-13.33,8.03-20.45,21.41-19.27,37.21,1.59,21.4,12.33,41.36,29.09,54.71,27.32,21.77,64.91,17.26,84.52-13.02Z" />
      <path d="M41.16,119.19c11.1,4.81,18.93,11.63,29.39,14.93,17.47,5.52,34.51,1.97,49.46-8.48l9.86-6.89c-5.92,24.84-31.11,41.22-56.47,32.34-14.48-5.07-26.83-16.17-32.24-31.91Z" />
    </svg>
  );
}

export function OceanLogo({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <OceanMark className={`h-8 w-8 ${light ? 'text-white' : 'text-ink'}`} />
      <span className={`font-display text-2xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        ocean
      </span>
    </span>
  );
}
