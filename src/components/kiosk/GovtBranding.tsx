import { useLanguage } from '@/contexts/LanguageContext';

export const TricolorStripe = () => (
  <div className="w-full h-1 flex">
    <div className="flex-1" style={{ background: 'hsl(24 90% 52%)' }} />
    <div className="flex-1 bg-white" />
    <div className="flex-1" style={{ background: 'hsl(140 60% 30%)' }} />
  </div>
);

export const AnimatedAshokaChakra = ({ size = 120 }: { size?: number }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <style>
        {`
          @keyframes chakraSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          @keyframes pulseGlow {
            0% { filter: drop-shadow(0 0 8px rgba(255,255,255,0.4)); }
            50% { filter: drop-shadow(0 0 20px rgba(255,255,255,0.9)); }
            100% { filter: drop-shadow(0 0 8px rgba(255,255,255,0.4)); }
          }

          @keyframes ringRotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(-360deg); }
          }
        `}
      </style>

      {/* Tricolor Rotating Ring */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background:
            "conic-gradient(#FF9933 0deg 120deg, #FFFFFF 120deg 240deg, #138808 240deg 360deg)",
          animation: "ringRotate 25s linear infinite"
        }}
      />

      {/* Dark Center Circle */}
      <div
        style={{
          width: "78%",
          height: "78%",
          borderRadius: "50%",
          backgroundColor: "#0B1F3A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "pulseGlow 4s ease-in-out infinite"
        }}
      >
        <svg
          viewBox="0 0 200 200"
          width="85%"
          height="85%"
          style={{
            animation: "chakraSpin 15s linear infinite",
            transformOrigin: "50% 50%"
          }}
        >
          {/* Outer Ring */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
          />

          {/* Center Dot */}
          <circle cx="100" cy="100" r="10" fill="#FFFFFF" />

          {/* 24 Spokes */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x = 100 + 90 * Math.cos(angle);
            const y = 100 + 90 * Math.sin(angle);

            return (
              <line
                key={i}
                x1="100"
                y1="100"
                x2={x}
                y2={y}
                stroke="#FFFFFF"
                strokeWidth="3"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
};



// Keep backward compat
export const AshokaChakra = AnimatedAshokaChakra ;


export const AshokaEmblem =AnimatedAshokaChakra;


export const GovtFooter = () => {
  const { t } = useLanguage();
  return (
    <footer className="mt-auto">
      <div className="text-center py-3 text-xs text-muted-foreground bg-muted/50">
        {t.welcome.govtTag}
      </div>
      <TricolorStripe />
    </footer>
  );
};
