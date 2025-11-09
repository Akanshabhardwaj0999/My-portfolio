// src/components/CircularProgressBar.tsx
import React from 'react';

interface CircularProgressBarProps {
  progress: number;
}

const CircularProgressBar: React.FC<CircularProgressBarProps> = ({ progress }) => {
  const radius = 50;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const dashArray = circumference;

  return (
    <svg
      height={radius * 2}
      width={radius * 2}
      className="block mx-auto"
    >
      {/* Background circle */}
      <circle
        stroke="#d2d6dc"
        fill="transparent"
        strokeWidth={strokeWidth}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />

      {/* Progress circle with animated fill */}
      <circle
        stroke="#6495ED"
        fill="transparent"
        strokeWidth={strokeWidth}
        strokeDasharray={dashArray}
        strokeDashoffset={circumference}
        style={{
          strokeDashoffset,
          transition: 'stroke-dashoffset 0.5s ease-in-out'
        }}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
        className="transform origin-center transition-transform duration-500"
        transform={`rotate(-90 ${radius} ${radius})`}
      />

      {/* Text showing progress percentage */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy=".3em"
        className="text-xl font-semibold text-gray-800"
      >
        {progress}%
      </text>
    </svg>
  );
};

export default CircularProgressBar;
