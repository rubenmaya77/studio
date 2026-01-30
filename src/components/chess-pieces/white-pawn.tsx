import React from 'react';

const WhitePawn: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 45 45" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M22.5 39.5H12.5C12.5 37.5 14.5 35.5 16.5 35.5C18.5 35.5 20.5 37.5 20.5 39.5" strokeLinecap="butt"/>
    <path d="M22.5 39.5H32.5C32.5 37.5 30.5 35.5 28.5 35.5C26.5 35.5 24.5 37.5 24.5 39.5" strokeLinecap="butt"/>
    <path d="M22.5 39.5V31.5" strokeLinecap="butt"/>
    <path d="M22.5 31.5C20.5 31.5 18.5 29.5 18.5 27.5C18.5 25.5 20.5 23.5 22.5 23.5C24.5 23.5 26.5 25.5 26.5 27.5C26.5 29.5 24.5 31.5 22.5 31.5" fill="#fff"/>
    <path d="M22.5 23.5C22.5 22.5 22.5 19.5 22.5 18.5C22.5 17.5 24.5 16.5 22.5 15.5C20.5 16.5 22.5 17.5 22.5 18.5" fill="#fff"/>
    <circle cx="22.5" cy="12.5" r="3" fill="#fff"/>
  </svg>
);

export default WhitePawn;
