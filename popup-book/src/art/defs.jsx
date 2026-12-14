// Shared SVG filters & patterns (referenced as url(#id) from every inline SVG).
// "cut"  = cut-cardstock: wobbly torn edge + paper grain + soft layer shadow
// "gouache" = painted fill: blotchy pigment variation + grain
export function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="cut" x="-8%" y="-8%" width="116%" height="124%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="edge" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="grain" />
          <feColorMatrix in="grain" type="saturate" values="0" result="g1" />
          <feComponentTransfer in="g1" result="g2">
            <feFuncR type="linear" slope="0.35" intercept="0.74" />
            <feFuncG type="linear" slope="0.35" intercept="0.74" />
            <feFuncB type="linear" slope="0.35" intercept="0.74" />
          </feComponentTransfer>
          <feComposite in="g2" in2="edge" operator="in" result="g3" />
          <feBlend in="edge" in2="g3" mode="multiply" result="tex" />
          <feComposite in="tex" in2="edge" operator="in" result="tex2" />
          <feDropShadow dx="0.8" dy="1.2" stdDeviation="0.9" floodColor="#2b1a0c" floodOpacity="0.28" />
        </filter>
        <filter id="gouache" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves="3" seed="2" result="blot" />
          <feColorMatrix in="blot" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.55 0 0 0 -0.12" result="blotA" />
          <feComposite in="SourceGraphic" in2="blotA" operator="arithmetic" k1="0" k2="1" k3="-0.18" k4="0.06" result="paint" />
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="11" result="warp" />
          <feDisplacementMap in="paint" in2="warp" scale="3" xChannelSelector="R" yChannelSelector="G" result="p2" />
          <feComposite in="p2" in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="softglow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <pattern id="stripes-yw" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#fff8e6" />
          <rect width="8" height="4" fill="#f5c63c" />
        </pattern>
        <pattern id="stonebrick" width="16" height="12" patternUnits="userSpaceOnUse">
          <rect width="16" height="12" fill="#8f8f8a" />
          <rect x="0.6" y="0.6" width="14.8" height="4.8" fill="#a3a39d" />
          <rect x="-7.4" y="6.6" width="14.8" height="4.8" fill="#9a9a94" />
          <rect x="8.6" y="6.6" width="14.8" height="4.8" fill="#a7a7a1" />
        </pattern>
        <pattern id="spruceplank" width="12" height="7" patternUnits="userSpaceOnUse">
          <rect width="12" height="7" fill="#6b4a2b" />
          <rect y="0.6" width="12" height="5.8" fill="#7a5634" />
          <rect x="5" y="2.5" width="4" height="1" fill="#664527" />
        </pattern>
        <pattern id="denim" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#9cc1e3" />
          <path d="M0 6 L6 0" stroke="#89b0d6" strokeWidth="1" />
        </pattern>
        <pattern id="snowdots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="8" r="1.6" fill="#fff" />
          <circle cx="26" cy="18" r="1.2" fill="#fff" />
          <circle cx="16" cy="33" r="1.8" fill="#fff" />
          <circle cx="35" cy="4" r="1" fill="#fff" />
        </pattern>
      </defs>
    </svg>
  );
}
