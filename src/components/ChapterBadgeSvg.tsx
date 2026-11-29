import React from 'react';

interface ChapterBadgeSvgProps {
  className?: string;
}

export const ChapterBadgeSvg: React.FC<ChapterBadgeSvgProps> = ({
  className = 'w-9 h-9',
}) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="#EBF4FA"
        stroke="#DCEAF4"
        strokeWidth="1.25"
      />
      <circle
        cx="20"
        cy="20"
        r="12.5"
        stroke="#0277BD"
        strokeWidth="1.2"
        strokeDasharray="2.5 2.5"
      />
      <path
        d="M20 9.5C15.8 9.5 13 12.6 13 16.5C13 18.2 13.7 19.7 14.5 20.8C13.8 22 13.5 23.4 13.9 24.9C14.5 27.6 16.8 29.5 19.3 29.5V9.5H20Z"
        stroke="#03395E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 9.5C24.2 9.5 27 12.6 27 16.5C27 18.2 26.3 19.7 25.5 20.8C26.2 22 26.5 23.4 26.1 24.9C25.5 27.6 23.2 29.5 20.7 29.5V9.5H20Z"
        stroke="#009FE3"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16.2" cy="16.5" r="1.4" fill="#03395E" />
      <circle cx="23.8" cy="16.5" r="1.4" fill="#009FE3" />
      <circle cx="16.8" cy="23.5" r="1.3" fill="#0277BD" />
      <circle cx="23.2" cy="23.5" r="1.3" fill="#38BDF8" />
      <path
        d="M16.2 16.5L23.8 16.5M16.8 23.5L23.2 23.5M16.2 16.5L16.8 23.5M23.8 16.5L23.2 23.5"
        stroke="#7DD3FC"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
};
