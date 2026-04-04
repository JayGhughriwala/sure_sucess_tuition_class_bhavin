import React from 'react';
import { cn } from '@/src/lib/utils';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className, size = 100 }) => {
  return (
    <div className={cn("relative flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 500 500"
        className="w-full h-full drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Circle */}
        <circle cx="250" cy="250" r="240" fill="#1e3a8a" stroke="#fbbf24" strokeWidth="8" />
        <circle cx="250" cy="250" r="220" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="10 5" />

        {/* Inner Circle */}
        <circle cx="250" cy="250" r="180" fill="#172554" stroke="#fbbf24" strokeWidth="4" />

        {/* Laurel Wreath (Simplified) */}
        <path
          d="M120 250 Q120 400 250 420 Q380 400 380 250"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="15"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d="M140 250 Q140 380 250 400 Q360 380 360 250"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Book */}
        <path
          d="M180 220 L250 200 L320 220 L320 320 L250 340 L180 320 Z"
          fill="#1e3a8a"
          stroke="#fbbf24"
          strokeWidth="4"
        />
        <path d="M250 200 L250 340" stroke="#fbbf24" strokeWidth="2" />

        {/* Torch */}
        <path
          d="M240 350 L260 350 L255 250 L245 250 Z"
          fill="#fbbf24"
        />
        <path
          d="M230 250 Q250 180 270 250 Q250 220 230 250"
          fill="#ef4444"
        >
          <animate
            attributeName="opacity"
            values="0.8;1;0.8"
            dur="1s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d="M240 240 Q250 200 260 240 Q250 220 240 240"
          fill="#f59e0b"
        >
          <animate
            attributeName="opacity"
            values="0.5;1;0.5"
            dur="0.8s"
            repeatCount="indefinite"
          />
        </path>

        {/* Text Path */}
        <defs>
          <path id="topTextPath" d="M100 250 A150 150 0 0 1 400 250" />
          <path id="bottomTextPath" d="M100 250 A150 150 0 0 0 400 250" />
        </defs>

        <text fill="white" fontSize="42" fontWeight="900" letterSpacing="10">
          <textPath href="#topTextPath" startOffset="50%" textAnchor="middle">
            SURE SUCCESS
          </textPath>
        </text>

        <text fill="#fbbf24" fontSize="32" fontWeight="700" letterSpacing="5">
          <textPath href="#bottomTextPath" startOffset="50%" textAnchor="middle">
            TUITION CLASS
          </textPath>
        </text>

        {/* Stars */}
        <polygon points="80,250 90,230 100,250 85,265 95,265" fill="#fbbf24" transform="translate(-10, 0)" />
        <polygon points="420,250 410,230 400,250 415,265 405,265" fill="#fbbf24" transform="translate(10, 0)" />
      </svg>
    </div>
  );
};
