import React from 'react';

const BlackBishop: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 45 45" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2" fill="#000" strokeLinecap="butt"/>
    <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0 .5.5 0 2z" fill="#000"/>
    <path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z" fill="#000"/>
    <path d="M17.5 26h10" fill="none" stroke="#fff" strokeWidth="1"/>
    <path d="M22.5 14.5m-2.5 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0" fill="#fff" stroke="none"/>
    <path d="M20.5 12.5l4 4" fill="none" stroke="#000" strokeWidth="1"/>
  </svg>
);

export default BlackBishop;
