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
