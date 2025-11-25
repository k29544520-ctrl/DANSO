import React from 'react';
import { Fingering } from '../types';

interface DansoFingeringProps {
  fingering: Fingering;
  size?: 'sm' | 'md' | 'lg';
  onChange?: (hole: keyof Fingering) => void;
  interactive?: boolean;
}

const DansoFingering: React.FC<DansoFingeringProps> = ({ 
  fingering, 
  size = 'md', 
  onChange,
  interactive = false
}) => {
  const scale = size === 'sm' ? 0.6 : size === 'lg' ? 1.5 : 1;
  const width = 140 * scale; 
  const height = 260 * scale;
  const holeRadius = 10 * scale;

  const handleHoleClick = (hole: keyof Fingering) => {
    if (interactive && onChange) {
      onChange(hole);
    }
  };

  const Hole = ({ 
    filled, 
    cx, 
    cy, 
    label, 
    holeKey,
    labelPos = 'left'
  }: { 
    filled: boolean; 
    cx: number; 
    cy: number; 
    label?: string;
    holeKey: keyof Fingering;
    labelPos?: 'left' | 'right';
  }) => (
    <g 
      onClick={() => handleHoleClick(holeKey)} 
      className={`${interactive ? 'cursor-pointer hover:opacity-80' : ''} transition-opacity`}
    >
      {/* Hit area for easier clicking */}
      {interactive && <circle cx={cx} cy={cy} r={holeRadius * 1.8} className="fill-transparent" />}
      
      <circle
        cx={cx}
        cy={cy}
        r={holeRadius}
        className={`
          transition-colors duration-200
          ${filled ? 'fill-[#3E2723]' : 'fill-[#E8DCC5] stroke-[#5D4037] stroke-[3]'}
        `}
      />
      {/* Shine effect for depth */}
      {filled && <circle cx={cx - holeRadius * 0.3} cy={cy - holeRadius * 0.3} r={holeRadius * 0.3} className="fill-white opacity-20" />}
      
      {label && (
        <text
          x={labelPos === 'left' ? cx - (holeRadius * 2.2) : cx + (holeRadius * 2.2)}
          y={cy + (holeRadius * 0.5)}
          textAnchor={labelPos === 'left' ? "end" : "start"}
          className="fill-[#6D4C41] font-display select-none pointer-events-none drop-shadow-sm"
          style={{ fontSize: 15 * scale }}
        >
          {label}
        </text>
      )}
    </g>
  );

  // Center of the bamboo body
  const bodyX = 50 * scale;
  const bambooWidth = 40 * scale;

  return (
    <div className="flex flex-col items-center justify-center p-2 select-none">
      <svg width={width} height={height} viewBox={`0 0 ${140} ${260}`} className="overflow-visible drop-shadow-xl">
        
        {/* Connection Line for Back Hole */}
        <path 
          d={`M ${50 + 20} 40 Q ${100} 40 ${100} 60`}
          className="stroke-[#A1887F] stroke-2 fill-none stroke-dashed opacity-50"
        />

        {/* Bamboo Body */}
        <defs>
          <linearGradient id="bambooGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C4A484" />
            <stop offset="50%" stopColor="#E6C9A8" />
            <stop offset="100%" stopColor="#C4A484" />
          </linearGradient>
        </defs>
        <rect 
            x={50 - 20} 
            y={0} 
            width={40} 
            height={240} 
            rx={20} 
            className="fill-[url(#bambooGradient)] stroke-[#8C6A4B] stroke-2" 
        />
        
        {/* Decorative Joints (Ma-di) */}
        <g className="stroke-[#5D4037] stroke-[3] opacity-40">
           <line x1={30} y1={50} x2={70} y2={50} />
           <line x1={30} y1={180} x2={70} y2={180} />
        </g>

        {/* Mouthpiece notch */}
        <path d="M 40 0 Q 50 12 60 0" className="fill-[#2d1b18]" />

        {/* Back Hole (Thumb) - Positioned to the Right */}
        <g>
            <text x={100} y={30} textAnchor="middle" className="fill-[#5D4037] font-display text-sm tracking-wide">뒤쪽</text>
            <Hole 
                filled={fingering.back} 
                cx={100} 
                cy={60} 
                label="제1공" 
                labelPos="right"
                holeKey="back" 
            />
        </g>

        {/* Front Holes - Centered on body */}
        <Hole filled={fingering.hole1} cx={50} cy={80} label="제2공" holeKey="hole1" />
        <Hole filled={fingering.hole2} cx={50} cy={120} label="제3공" holeKey="hole2" />
        <Hole filled={fingering.hole3} cx={50} cy={160} label="제4공" holeKey="hole3" />
        <Hole filled={fingering.hole4} cx={50} cy={200} label="제5공" holeKey="hole4" />
        
        <text x={50} y={250} textAnchor="middle" className="fill-[#8D6E63] font-display opacity-90 pointer-events-none" style={{ fontSize: 12 * scale }}>
            (맨 아래 구멍은 막지 않아요)
        </text>
      </svg>
    </div>
  );
};

export default DansoFingering;