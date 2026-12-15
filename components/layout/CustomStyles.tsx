'use client';
import React from 'react';

const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap');

    :root {
      --rail-navy: #070b14;
      --rail-slate: #0f172a;
      --rail-orange: #ff5722;
      --rail-crimson: #e11d48;
      --rail-amber: #f59e0b;
      --glass-bg: rgba(15, 23, 42, 0.72);
      --glass-border: rgba(255, 255, 255, 0.11);
    }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--rail-navy);
      color: #f8fafc;
      overflow-x: hidden;
    }

    .font-mono-code {
      font-family: 'JetBrains Mono', monospace;
    }

    /* Glassmorphism Panels */
    .glass-panel {
      background: var(--glass-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--glass-border);
      box-shadow: 0 20px 45px -15px rgba(0, 0, 0, 0.65);
    }

    .glass-card {
      background: linear-gradient(145deg, rgba(30, 41, 59, 0.62) 0%, rgba(15, 23, 42, 0.82) 100%);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.08);
      transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .glass-card:hover {
      border-color: rgba(255, 87, 34, 0.45);
      transform: translateY(-2px);
      box-shadow: 0 14px 30px -10px rgba(255, 87, 34, 0.22);
    }

    /* Animated Railway Track Sleepers (Perspective Motion) */
    @keyframes sleeperMove {
      0% {
        transform: translateY(-40px) scaleY(0.6);
        opacity: 0;
      }
      15% {
        opacity: 0.75;
      }
      85% {
        opacity: 0.85;
      }
      100% {
        transform: translateY(340px) scaleY(1.45);
        opacity: 0;
      }
    }

    @keyframes trainPass {
      0% {
        transform: translateX(-110%);
      }
      45% {
        transform: translateX(0%);
      }
      55% {
        transform: translateX(5%);
      }
      100% {
        transform: translateX(125%);
      }
    }

    @keyframes parallaxClouds {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-50%);
      }
    }

    @keyframes signalPulse {
      0%, 100% {
        opacity: 1;
        box-shadow: 0 0 16px #22c55e, 0 0 32px rgba(34, 197, 94, 0.5);
      }
      50% {
        opacity: 0.55;
        box-shadow: 0 0 6px #22c55e;
      }
    }

    .animate-sleeper {
      animation: sleeperMove 2.2s linear infinite;
    }

    .animate-train-silhouette {
      animation: trainPass 14s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }

    .animate-signal {
      animation: signalPulse 2s ease-in-out infinite;
    }

    /* Custom Scrollbar */
    ::-webkit-scrollbar {
      width: 7px;
      height: 7px;
    }
    ::-webkit-scrollbar-track {
      background: #070b14;
    }
    ::-webkit-scrollbar-thumb {
      background: #334155;
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #ff5722;
    }

    /* Ticket Perforation Notch */
    .ticket-divider {
      position: relative;
      border-top: 2px dashed rgba(148, 163, 184, 0.28);
    }
    .ticket-divider::before,
    .ticket-divider::after {
      content: '';
      position: absolute;
      top: -11px;
      width: 20px;
      height: 20px;
      background-color: #070b14;
      border-radius: 9999px;
    }
    .ticket-divider::before {
      left: -26px;
    }
    .ticket-divider::after {
      right: -26px;
    }
  `}</style>
);

export default CustomStyles;
