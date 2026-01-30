import React from 'react';

const BlackKnight: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 45 45" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M9.5 39.5H35.5" strokeLinecap="butt"/>
    <path d="M13 39.5V36.5" strokeLinecap="butt"/>
    <path d="M15 36.5C11.5 33.5 11 29.5 12.5 26.5C14 23.5 16 22 19 22C22.5 22 23 24 23.5 26.5C24 29.5 23.5 33.5 20.5 36.5H29.5C26.5 33.5 26 29.5 27.5 26.5C29 23.5 31 22 34 22C37.5 22 38 24 38.5 26.5C39 29.5 38.5 33.5 35.5 36.5V39.5H13" fill="#000"/>
    <path d="M19 22C17.5 16 19.5 12 23 10.5C26.5 9 30.5 9.5 31 13C31.5 16.5 31 22 31 22" fill="#000"/>
    <path d="M23 10.5C24.5 9.5 26.5 9 27.5 9.5C28.5 10 28.5 11.5 26 12.5C23.5 13.5 22.5 12 23 10.5" fill="#fff"/>
    <path d="M25 15.5A.5.5 0 1 1 24 15.5.5.5 0 1 1 25 15.5z" fill="#fff" stroke="#fff"/>
  </svg>
);

export default BlackKnight;
