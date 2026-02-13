
import React, { useMemo } from 'react';

const FloralBackground: React.FC = () => {
  const hearts = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 25}s`,
      duration: `${20 + Math.random() * 30}s`,
      size: `${12 + Math.random() * 25}px`,
      sway: `${Math.random() * 100 - 50}px`,
      color: i % 4 === 0 ? '#e11d48' : i % 4 === 1 ? '#fb7185' : i % 4 === 2 ? '#be123c' : '#881337',
      opacity: 0.3 + Math.random() * 0.4
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      <style>{`
        @keyframes heartFall {
          0% { 
            transform: translateY(-10vh) translateX(0) rotate(0deg) scale(1); 
            opacity: 0; 
          }
          10% { opacity: var(--target-opacity); }
          90% { opacity: var(--target-opacity); }
          100% { 
            transform: translateY(110vh) translateX(var(--sway)) rotate(360deg) scale(0.8); 
            opacity: 0; 
          }
        }
        .heart-container {
          position: absolute;
          animation: heartFall linear infinite;
          will-change: transform, opacity;
        }
      `}</style>
      {hearts.map((h) => (
        <div
          key={h.id}
          className="heart-container"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.duration,
            width: h.size,
            height: h.size,
            // @ts-ignore
            '--sway': h.sway,
            '--target-opacity': h.opacity,
          } as any}
        >
          <svg viewBox="0 0 24 24" fill={h.color} className="w-full h-full drop-shadow-[0_0_8px_rgba(225,29,72,0.3)]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FloralBackground;
