import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
}

export function PaletteIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67a.528.528 0 0 1-.13-.33c0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"
        fill={color}
        opacity={0.2}
      />
      <circle cx="7.5" cy="11.5" r="1.5" fill={color} />
      <circle cx="10.5" cy="7.5" r="1.5" fill={color} />
      <circle cx="14.5" cy="7.5" r="1.5" fill={color} />
      <circle cx="17.5" cy="11.5" r="1.5" fill={color} />
      <path
        d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67a.528.528 0 0 1-.13-.33c0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function DropletIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z"
        fill={color}
        opacity={0.2}
      />
      <path
        d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function SparkleIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2L14.09 8.26L20 9.27L15.55 13.97L16.91 20L12 16.9L7.09 20L8.45 13.97L4 9.27L9.91 8.26L12 2Z"
        fill={color}
        opacity={0.2}
      />
      <path
        d="M12 2L14.09 8.26L20 9.27L15.55 13.97L16.91 20L12 16.9L7.09 20L8.45 13.97L4 9.27L9.91 8.26L12 2Z"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function WheelIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.5} opacity={0.3} />
      <circle cx="12" cy="12" r="3" fill={color} opacity={0.4} />
      <line x1="12" y1="3" x2="12" y2="9" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <line x1="12" y1="15" x2="12" y2="21" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <line x1="3" y1="12" x2="9" y2="12" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <line x1="15" y1="12" x2="21" y2="12" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <line x1="5.64" y1="5.64" x2="9.88" y2="9.88" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <line x1="14.12" y1="14.12" x2="18.36" y2="18.36" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <line x1="5.64" y1="18.36" x2="9.88" y2="14.12" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <line x1="14.12" y1="9.88" x2="18.36" y2="5.64" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

export function FireIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12.1 2.8c.3 2.2-.7 3.8-2.3 5.4-1.2 1.2-2 2.5-2 4.1 0 2.7 2 4.9 4.8 4.9s4.8-2.2 4.8-4.9c0-2-1-3.5-2.8-5.3-.9-.9-1.8-2.1-2.5-4.2z"
        fill={color}
        opacity={0.25}
      />
      <path
        d="M12 3c.5 1.8-.2 3.2-1.5 4.6-1.2 1.3-2.2 2.7-2.2 4.7 0 2.5 1.9 4.7 4.7 4.7s4.7-2.2 4.7-4.7c0-2.1-1-3.6-2.6-5.2C13.9 5.8 12.8 4.6 12 3z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M12.1 10.2c-.8.8-1.3 1.6-1.3 2.6 0 1.2.9 2.2 2.2 2.2 1.2 0 2.2-1 2.2-2.2 0-.9-.4-1.7-1.2-2.5"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckCircleIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" fill={color} opacity={0.2} />
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.6} />
      <path d="M8 12.3L10.8 15L16 9.8" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShareIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 4V14" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <path d="M8.5 7.5L12 4L15.5 7.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="5" y="12" width="14" height="8" rx="2.5" stroke={color} strokeWidth={1.8} />
      <rect x="5" y="12" width="14" height="8" rx="2.5" fill={color} opacity={0.12} />
    </svg>
  );
}

export function PieChartIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.8} />
      <circle cx="12" cy="12" r="9" fill={color} opacity={0.12} />
      <path d="M12 12V3C16.97 3 21 7.03 21 12H12Z" fill={color} opacity={0.35} />
      <path d="M12 12L18.4 18.4" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 3L5 6.2V11.3C5 15.4 7.9 19.2 12 20.5C16.1 19.2 19 15.4 19 11.3V6.2L12 3Z"
        fill={color}
        opacity={0.2}
      />
      <path
        d="M12 3L5 6.2V11.3C5 15.4 7.9 19.2 12 20.5C16.1 19.2 19 15.4 19 11.3V6.2L12 3Z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 11.9L11.2 14L15 10.2" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseCircleIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" fill={color} opacity={0.2} />
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.6} />
      <path d="M9.4 9.4L14.6 14.6M14.6 9.4L9.4 14.6" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 6L18 18M18 6L6 18" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12H19" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <path d="M13.5 6.5L19 12L13.5 17.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
