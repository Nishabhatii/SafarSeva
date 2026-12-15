'use client';
import React from 'react';

const RailwayBackground = () => {
  const sleepers = Array.from({ length: 12 });

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
      {/* Deep Twilight / Night Railway Sky Gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 18%, rgba(255, 87, 34, 0.14) 0%, rgba(15, 23, 42, 0.92) 48%, #050811 100%)'
        }}
      />

      {/* Subtle Ambient Grid */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      {/* Distant Mountain / City Skyline Silhouette */}
      <svg className="absolute bottom-[32%] left-0 w-full h-44 opacity-25" viewBox="0 0 1440 200" preserveAspectRatio="none">
        <path 
          fill="#1e293b" 
          d="M0,160 L120,120 L240,145 L380,90 L520,135 L680,85 L840,130 L1020,75 L1190,125 L1320,95 L1440,130 L1440,200 L0,200 Z" 
        />
        {/* Overhead Electric Catenary Poles */}
        {[140, 420, 700, 980, 1260].map((x, idx) => (
          <g key={idx} stroke="#475569" strokeWidth="2.5" opacity="0.65">
            <line x1={x} y1="45" x2={x} y2="195" />
            <line x1={x - 24} y1="62" x2={x + 24} y2="62" />
            <line x1={x - 16} y1="78" x2={x + 16} y2="78" />
          </g>
        ))}
        {/* Catenary Overhead Wire */}
        <path d="M0,62 Q360,72 720,62 T1440,62" fill="none" stroke="#ff5722" strokeWidth="1" opacity="0.35" />
      </svg>

      {/* Railway Signal Post on Right Horizon */}
      <div className="hidden md:flex flex-col items-center absolute right-[12%] bottom-[34%] opacity-75">
        <div className="w-5 h-12 rounded-full bg-slate-900 border border-slate-700 flex flex-col items-center justify-around py-1.5 shadow-lg">
          <span className="w-2.5 h-2.5 rounded-full bg-red-950" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-950" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-signal" />
        </div>
        <div className="w-1 h-24 bg-slate-700" />
      </div>

      {/* Moving High-Speed Vande Bharat / Express Train Silhouette on Horizon */}
      <div className="absolute bottom-[33%] left-0 w-full overflow-hidden h-14 opacity-55">
        <div className="animate-train-silhouette flex items-center w-[680px]">
          {/* Headlight Beam */}
          <div 
            className="w-40 h-10 -mr-4 order-last"
            style={{
              background: 'linear-gradient(90deg, rgba(255, 237, 213, 0.65) 0%, rgba(255, 87, 34, 0) 100%)',
              clipPath: 'polygon(0 35%, 100% 0%, 100% 100%, 0 65%)'
            }}
          />
          {/* Aerodynamic Train Coaches */}
          <div className="flex items-center space-x-1.5 bg-gradient-to-r from-slate-800 via-slate-700 to-orange-500/80 px-4 py-2 rounded-r-full rounded-l-md border-b-2 border-orange-500 shadow-[0_0_25px_rgba(255,87,34,0.45)]">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="w-6 h-2.5 rounded-xs bg-amber-200/80 shadow-[0_0_8px_rgba(253,224,71,0.7)]" />
            ))}
          </div>
        </div>
      </div>

      {/* Perspective 3D Railway Track Bed at Bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[34%]"
        style={{
          perspective: '420px',
          background: 'linear-gradient(180deg, rgba(15,23,42,0.4) 0%, rgba(7,11,20,0.98) 100%)'
        }}
      >
        {/* Horizon Glow Line */}
        <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

        {/* Perspective Track Container */}
        <div 
          className="relative w-full max-w-4xl mx-auto h-full flex justify-center"
          style={{
            transform: 'rotateX(58deg)',
            transformOrigin: 'top center'
          }}
        >
          {/* Animated Concrete / Wooden Railway Sleepers */}
          {sleepers.map((_, index) => (
            <div
              key={index}
              className="animate-sleeper absolute w-[68%] sm:w-[54%] h-3.5 bg-gradient-to-r from-slate-800/40 via-slate-600/75 to-slate-800/40 rounded-xs border-t border-slate-500/30"
              style={{
                animationDelay: `${-(index * (2.2 / sleepers.length))}s`
              }}
            />
          ))}

          {/* Left & Right Steel Rails with Orange Sunset Specular Highlight */}
          <div className="absolute top-0 bottom-0 left-[26%] sm:left-[32%] w-2 bg-gradient-to-b from-orange-400/50 via-slate-300/80 to-slate-500 shadow-[0_0_15px_rgba(255,87,34,0.35)]" />
          <div className="absolute top-0 bottom-0 right-[26%] sm:right-[32%] w-2 bg-gradient-to-b from-orange-400/50 via-slate-300/80 to-slate-500 shadow-[0_0_15px_rgba(255,87,34,0.35)]" />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default RailwayBackground;
