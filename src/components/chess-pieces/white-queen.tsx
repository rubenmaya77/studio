import React from 'react';

const WhiteQueen: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 45 45" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z" fill="#fff"/>
    <path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11-3-11-3 11-4-11-3 11-3-11-7 11 2-12" fill="#fff"/>
    <path d="M9 26c0 2 1.5 4 4 4h19c2.5 0 4-2 4-4" strokeLinecap="butt"/>
    <path d="M9 26c0 2 1.5 4 4 4h19c2.5 0 4-2 4-4" fill="#fff"/>
    <path d="M13 30c0 2 2.5 4 9.5 4s9.5-2 9.5-4" strokeLinecap="butt"/>
    <path d="M13 30c0 2 2.5 4 9.5 4s9.5-2 9.5-4" fill="#fff"/>
    <path d="M12.5 39.5h20s-1 1-10 1-10-1-10-1z" strokeLinecap="butt"/>
    <path d="M12.5 39.5h20s-1 1-10 1-10-1-10-1z" fill="#fff"/>
  </svg>
);

export default WhiteQueen;
