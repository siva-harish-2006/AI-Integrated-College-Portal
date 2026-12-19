export function UniversityLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${sizeClasses[size]}`}>
      {/* Exact Kalasalingam University Circular Seal Emblem from Screenshot 1 */}
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md" fill="none">
        {/* Outer deep blue scalloped / circular border */}
        <circle cx="60" cy="55" r="48" fill="#1A4A8B" stroke="#0D2D59" strokeWidth="2" />
        <circle cx="60" cy="55" r="44" fill="none" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3 1.5" />
        
        {/* Inner white circle */}
        <circle cx="60" cy="55" r="38" fill="#FFFFFF" />
        
        {/* Inner red ring */}
        <circle cx="60" cy="55" r="34" fill="#C0262D" stroke="#FBBF24" strokeWidth="1.5" />
        
        {/* Core cream circle */}
        <circle cx="60" cy="55" r="26" fill="#FFFBEB" />

        {/* Golden knowledge flame */}
        <path
          d="M60 35 C56 42 53 45 56 50 C58 53 62 53 64 50 C67 45 64 42 60 35 Z"
          fill="#F59E0B"
        />
        <path
          d="M60 40 C58 43 56 46 58 48 C59 49 61 49 62 48 C63 46 62 43 60 40 Z"
          fill="#FDE68A"
        />
        
        {/* Open book */}
        <path
          d="M44 60 C50 56 57 56 60 60 C63 56 70 56 76 60 L76 67 C70 63 63 63 60 67 C57 63 50 63 44 67 Z"
          fill="#1E3A8A"
        />
        <line x1="60" y1="60" x2="60" y2="67" stroke="#F59E0B" strokeWidth="1.5" />

        {/* Curved text effect representation */}
        <path
          id="textPathUpper"
          d="M 22 55 A 38 38 0 0 1 98 55"
          fill="none"
        />
        <text fontSize="7" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
          <textPath href="#textPathUpper" startOffset="50%">
            KALASALINGAM
          </textPath>
        </text>

        {/* Lower Yellow Ribbon Banner */}
        <path
          d="M20 95 L28 88 L92 88 L100 95 L95 102 L88 97 L32 97 L25 102 Z"
          fill="#FBBF24"
          stroke="#B45309"
          strokeWidth="1"
        />
        <text x="60" y="94" fontSize="5.5" fill="#78350F" fontWeight="bold" textAnchor="middle">
          அறிவு அற்றம் காக்கும் கருவி
        </text>
      </svg>
    </div>
  );
}
