export function HouseArt() {
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
      <circle cx="266" cy="41" r="32" fill="#fbbf24" opacity=".16" />
      <circle cx="266" cy="41" r="21" fill="#fbbf24" />
      <ellipse cx="158" cy="199" rx="142" ry="7" fill="#0f766e" opacity=".13" />
      <path d="M41 130 78 64l40 66v68H41Z" fill="#fffaf0" />
      <path d="M116 130h154v68H116Z" fill="#f8e4c9" />
      <path d="M116 134h154v14H116Z" fill="#92400e" opacity=".12" />
      <rect x="65" y="153" width="27" height="45" rx="2" fill="#92400e" />
      <circle cx="86" cy="177" r="1.8" fill="#fde68a" />
      <circle cx="78" cy="122" r="9" fill="#387087" stroke="#f1d7b5" strokeWidth="3" />
      {[139, 204].map((x) => (
        <g key={x} transform={`translate(${x} 156)`}>
          <rect width="43" height="27" rx="1" fill="#387087" stroke="#fffaf0" strokeWidth="4" />
          <path d="M21.5 0v27" stroke="#fffaf0" strokeWidth="2" />
        </g>
      ))}
      <path d="M32 138 78 62l46 76h154" fill="none" stroke="#92400e" strokeWidth="7" strokeLinejoin="round" />
      {/* Keep the roof and all twelve modules in the same coordinate system. */}
      <g transform="matrix(1 0 .6 1 78 60)">
        <rect width="156" height="78" rx="2" fill="#b45309" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`translate(${7 + (i % 4) * 36} ${7 + Math.floor(i / 4) * 22})`}>
            <rect width="33" height="19" rx="1.5" fill="#183958" stroke="#bae6fd" strokeWidth="1.5" />
            <path d="M11 1v17M22 1v17M1 9.5h31" stroke="#7dd3fc" strokeWidth=".8" opacity=".6" />
          </g>
        ))}
      </g>
    </svg>
  );
}
