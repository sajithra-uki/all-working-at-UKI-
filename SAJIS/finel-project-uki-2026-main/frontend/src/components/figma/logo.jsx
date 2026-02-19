import React from 'react';

const Logo = ({ className = "w-8 h-8" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="/home/uki-dsa-03/Downloads/loogoo"
    >
      <circle cx="50" cy="50" r="45" stroke="#10b981" strokeWidth="5" fill="white" />
      <path
        d="M30 50 L45 65 L70 35"
        stroke="#10b981"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="50" cy="50" r="10" fill="#10b981" />
    </svg>
  );
};

export default Logo;