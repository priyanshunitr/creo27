/** Articulated vector illustration. Shared hinge points keep paper panels connected. */
export function OrigamiCrane() {
 return <svg className="vector-crane" viewBox="0 0 1600 1000" role="img" aria-label="Red origami crane with articulated paper wings" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <linearGradient id="paper-red" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f24b50"/><stop offset="1" stopColor="#b8172c"/></linearGradient>
   <linearGradient id="paper-shadow" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a11429"/><stop offset="1" stopColor="#5f101b"/></linearGradient>
   <linearGradient id="paper-light" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ff6662"/><stop offset="1" stopColor="#cc2539"/></linearGradient>
   <filter id="paper-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch" result="noise"/><feColorMatrix in="noise" type="saturate" values="0"/><feBlend in="SourceGraphic" mode="soft-light"/></filter>
  </defs>
  <g className="vector-art" strokeLinejoin="round">
   <g className="vector-wing-back">
    <path d="M 650 500 L 1040 20 L 945 440 L 845 565 Z" fill="url(#paper-red)"/>
    <path d="M 1040 20 L 845 565 L 945 440 Z" fill="url(#paper-shadow)"/>
    <path d="M 650 500 L 1040 20 L 805 465 Z" fill="url(#paper-light)"/>
    <path d="M 650 500 L 1040 20 L 845 565" fill="none" stroke="#ff8372" strokeOpacity=".65" strokeWidth="2"/>
   </g>
   <g className="vector-neck">
    <path d="M 920 600 L 1240 270 L 1560 360 L 1305 325 L 1110 590 Z" fill="url(#paper-red)"/>
    <path d="M 920 600 L 1240 270 L 1305 325 L 1100 540 Z" fill="url(#paper-shadow)"/>
    <path d="M 1240 270 L 1560 360 L 1305 325 Z" fill="url(#paper-light)"/>
    <path d="M 1240 270 L 1560 360 M 1240 270 L 1100 540" fill="none" stroke="#fa6b60" strokeWidth="2"/>
   </g>
   <g className="vector-body">
    <path d="M 520 565 L 845 435 L 1100 540 L 900 650 L 400 955 L 550 710 Z" fill="url(#paper-red)"/>
    <path d="M 845 435 L 900 650 L 400 955 Z" fill="url(#paper-light)"/>
    <path d="M 845 435 L 1100 540 L 900 650 Z" fill="url(#paper-shadow)"/>
    <path d="M 520 565 L 550 710 L 845 435 Z" fill="#981429"/>
    <path d="M 400 955 L 900 650 L 845 435 L 1100 540" fill="none" stroke="#f56760" strokeWidth="2"/>
   </g>
   <g className="vector-wing-front">
    <path d="M 845 540 L 50 345 L 385 565 L 550 710 Z" fill="url(#paper-red)"/>
    <path d="M 50 345 L 845 540 L 385 565 Z" fill="url(#paper-light)"/>
    <path d="M 385 565 L 845 540 L 550 710 Z" fill="url(#paper-shadow)"/>
    <path d="M 50 345 L 845 540 L 385 565" fill="none" stroke="#ff8a78" strokeWidth="2"/>
   </g>
  </g>
 </svg>;
}
