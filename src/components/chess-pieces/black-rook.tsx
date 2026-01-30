import React from 'react';

const BlackRook: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 45 45" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M9 39.5h27" fill="none" strokeLinecap="butt"/>
    <path d="M12.5 32l1.5-1.5h17l1.5 1.5" fill="#000"/>
    <path d="M12 39.5h21V32H12z" fill="#000"/>
    <path d="M14 29.5v-13h17v13" fill="#000"/>
    <path d="M14 16.5h17" fill="none" strokeLinecap="butt"/>
    <path d="M11 14h23" fill="none" strokeLinecap="butt"/>
    <path d="M11 14V9h4v2h5V9h5v2h5V9h4v5" fill="#000"/>
  </svg>
);

export default BlackRook;
