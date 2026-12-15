import React, { useState, useEffect, useRef } from 'react';
import { 
  Train, 
  Clock, 
  Ticket, 
  Utensils, 
  Camera, 
  CreditCard, 
  MapPin, 
  Calendar, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Users, 
  ShieldAlert, 
  Plus, 
  Minus, 
  ShoppingBag, 
  QrCode, 
  Smartphone, 
  Building2, 
  Upload, 
  X, 
  Download, 
  Navigation, 
  Sparkles, 
  ChevronRight,
  Info,
  RefreshCw,
  FileText
} from 'lucide-react';

// ============================================================================
// MOCK DATA FOR INDIAN RAILWAYS (STATIONS, TRAINS, FOOD, COMPLAINTS)
// ============================================================================

const STATIONS = [
  { code: 'NDLS', name: 'New Delhi' },
  { code: 'BCT', name: 'Mumbai Central' },
  { code: 'HWH', name: 'Howrah Jn' },
  { code: 'MAS', name: 'MGR Chennai Central' },
  { code: 'SBC', name: 'KSR Bengaluru' },
  { code: 'BSB', name: 'Varanasi Jn' },
  { code: 'ADI', name: 'Ahmedabad Jn' },
  { code: 'PUNE', name: 'Pune Jn' },
  { code: 'JP', name: 'Jaipur Jn' },
  { code: 'BPL', name: 'Rani Kamalapati (Bhopal)' }
];

const TRAINS_DATA = [
  {
    number: '22436',
    name: 'Vande Bharat Express',
    type: 'VANDE BHARAT',
    from: 'NDLS',
    to: 'BSB',
    depTime: '06:00',
    arrTime: '14:00',
    duration: '08h 00m',
    days: ['M', 'T', 'W', 'F', 'S', 'S'],
    status: 'On Time',
    delayMins: 0,
    currentStation: 'Prayagraj Jn (PRYJ)',
    nextStation: 'Varanasi Jn (BSB)',
    speed: '128 km/h',
    classes: {
      EC: { status: 'AVL 18', price: 3290, type: 'AVL' },
      CC: { status: 'AVL 64', price: 1750, type: 'AVL' }
    },
    route: [
      { code: 'NDLS', name: 'New Delhi', arr: 'Start', dep: '06:00', pf: 16, dist: '0 km', status: 'departed', delay: 'On Time' },
      { code: 'CNB', name: 'Kanpur Central', arr: '10:08', dep: '10:10', pf: 1, dist: '440 km', status: 'departed', delay: 'On Time' },
      { code: 'PRYJ', name: 'Prayagraj Jn', arr: '12:08', dep: '12:10', pf: 4, dist: '634 km', status: 'current', delay: 'On Time' },
      { code: 'BSB', name: 'Varanasi Jn', arr: '14:00', dep: 'End', pf: 1, dist: '759 km', status: 'upcoming', delay: 'On Time' }
    ]
  },
  {
    number: '12952',
    name: 'Mumbai Tejas Rajdhani',
    type: 'RAJDHANI',
    from: 'NDLS',
    to: 'BCT',
    depTime: '16:55',
    arrTime: '08:35',
    duration: '15h 40m',
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    status: 'Delayed by 12m',
    delayMins: 12,
    currentStation: 'Vadodara Jn (BRC)',
    nextStation: 'Surat (ST)',
    speed: '115 km/h',
    classes: {
      '1A': { status: 'AVL 04', price: 4755, type: 'AVL' },
      '2A': { status: 'AVL 22', price: 2810, type: 'AVL' },
      '3A': { status: 'RAC 14', price: 1995, type: 'RAC' }
    },
    route: [
      { code: 'NDLS', name: 'New Delhi', arr: 'Start', dep: '16:55', pf: 3, dist: '0 km', status: 'departed', delay: 'On Time' },
      { code: 'KOTA', name: 'Kota Jn', arr: '21:30', dep: '21:40', pf: 2, dist: '465 km', status: 'departed', delay: '+5m' },
      { code: 'RTM', name: 'Ratlam Jn', arr: '00:42', dep: '00:45', pf: 4, dist: '731 km', status: 'departed', delay: '+8m' },
      { code: 'BRC', name: 'Vadodara Jn', arr: '03:51', dep: '04:01', pf: 1, dist: '992 km', status: 'current', delay: '+12m' },
      { code: 'ST', name: 'Surat', arr: '05:25', dep: '05:30', pf: 1, dist: '1121 km', status: 'upcoming', delay: '+10m' },
      { code: 'BCT', name: 'Mumbai Central', arr: '08:35', dep: 'End', pf: 3, dist: '1384 km', status: 'upcoming', delay: 'On Time' }
    ]
  },
  {
    number: '12002',
    name: 'Rani Kamalapati Shatabdi',
    type: 'SHATABDI',
    from: 'NDLS',
    to: 'BPL',
    depTime: '06:00',
    arrTime: '14:25',
    duration: '08h 25m',
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    status: 'On Time',
    delayMins: 0,
    currentStation: 'VGL Jhansi Jn (VGLJ)',
    nextStation: 'Lalitpur Jn (LAR)',
    speed: '130 km/h',
    classes: {
      EC: { status: 'AVL 11', price: 2540, type: 'AVL' },
      CC: { status: 'AVL 48', price: 1320, type: 'AVL' }
    },
    route: [
      { code: 'NDLS', name: 'New Delhi', arr: 'Start', dep: '06:00', pf: 1, dist: '0 km', status: 'departed', delay: 'On Time' },
      { code: 'AGC', name: 'Agra Cantt', arr: '07:50', dep: '07:55', pf: 1, dist: '195 km', status: 'departed', delay: 'On Time' },
      { code: 'GWL', name: 'Gwalior Jn', arr: '09:18', dep: '09:20', pf: 1, dist: '313 km', status: 'departed', delay: 'On Time' },
      { code: 'VGLJ', name: 'VGL Jhansi Jn', arr: '10:35', dep: '10:43', pf: 2, dist: '410 km', status: 'current', delay: 'On Time' },
      { code: 'BPL', name: 'Rani Kamalapati', arr: '14:25', dep: 'End', pf: 1, dist: '707 km', status: 'upcoming', delay: 'On Time' }
    ]
  },
  {
    number: '12302',
    name: 'Kolkata Rajdhani Express',
    type: 'RAJDHANI',
    from: 'NDLS',
    to: 'HWH',
    depTime: '16:50',
    arrTime: '10:05',
    duration: '17h 15m',
    days: ['M', 'T', 'W', 'T', 'S', 'S'],
    status: 'On Time',
    delayMins: 0,
    currentStation: 'DD Upadhyaya Jn (DDU)',
    nextStation: 'Gaya Jn (GAYA)',
    speed: '120 km/h',
    classes: {
      '1A': { status: 'WL 02', price: 4980, type: 'WL' },
      '2A': { status: 'AVL 09', price: 2920, type: 'AVL' },
      '3A': { status: 'AVL 31', price: 2065, type: 'AVL' }
    },
    route: [
      { code: 'NDLS', name: 'New Delhi', arr: 'Start', dep: '16:50', pf: 9, dist: '0 km', status: 'departed', delay: 'On Time' },
      { code: 'CNB', name: 'Kanpur Central', arr: '21:32', dep: '21:37', pf: 1, dist: '440 km', status: 'departed', delay: 'On Time' },
      { code: 'PRYJ', name: 'Prayagraj Jn', arr: '23:43', dep: '23:45', pf: 1, dist: '634 km', status: 'departed', delay: 'On Time' },
      { code: 'DDU', name: 'DD Upadhyaya Jn', arr: '01:35', dep: '01:45', pf: 2, dist: '786 km', status: 'current', delay: 'On Time' },
      { code: 'HWH', name: 'Howrah Jn', arr: '10:05', dep: 'End', pf: 9, dist: '1451 km', status: 'upcoming', delay: 'On Time' }
    ]
  },
  {
    number: '12627',
    name: 'Karnataka Superfast Exp',
    type: 'SUPERFAST',
    from: 'SBC',
    to: 'NDLS',
    depTime: '19:20',
    arrTime: '09:00',
    duration: '37h 40m',
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    status: 'Delayed by 24m',
    delayMins: 24,
    currentStation: 'Itarsi Jn (ET)',
    nextStation: 'Bhopal Jn (BPL)',
    speed: '104 km/h',
    classes: {
      '1A': { status: 'AVL 02', price: 5410, type: 'AVL' },
      '2A': { status: 'AVL 15', price: 3190, type: 'AVL' },
      '3A': { status: 'AVL 42', price: 2210, type: 'AVL' },
      SL: { status: 'RAC 28', price: 845, type: 'RAC' }
    },
    route: [
      { code: 'SBC', name: 'KSR Bengaluru', arr: 'Start', dep: '19:20', pf: 1, dist: '0 km', status: 'departed', delay: 'On Time' },
      { code: 'SC', name: 'Secunderabad Jn', arr: '07:20', dep: '07:35', pf: 10, dist: '642 km', status: 'departed', delay: '+10m' },
      { code: 'NGP', name: 'Nagpur Jn', arr: '16:25', dep: '16:30', pf: 2, dist: '1220 km', status: 'departed', delay: '+18m' },
      { code: 'ET', name: 'Itarsi Jn', arr: '21:10', dep: '21:20', pf: 3, dist: '1518 km', status: 'current', delay: '+24m' },
      { code: 'NDLS', name: 'New Delhi', arr: '09:00', dep: 'End', pf: 4, dist: '2365 km', status: 'upcoming', delay: '+15m' }
    ]
  }
];

const FOOD_MENU = [
  {
    id: 'f1',
    name: 'Maharaja Veg Deluxe Thali',
    category: 'Thalis',
    station: 'Kanpur Central (CNB)',
    vendor: 'IRCTC Jan Ahaar Kitchen',
    price: 249,
    rating: 4.7,
    veg: true,
    prepTime: '25 mins',
    desc: 'Paneer Butter Masala, Dal Makhani, Jeera Rice, 3 Butter Roti, Gulab Jamun, Raita & Papad.',
    badge: 'Bestseller'
  },
  {
    id: 'f2',
    name: 'Hyderabadi Chicken Dum Biryani',
    category: 'Biryani',
    station: 'Prayagraj Jn (PRYJ)',
    vendor: 'Behrouz Rail Kitchen',
    price: 319,
    rating: 4.8,
    veg: false,
    prepTime: '30 mins',
    desc: 'Aromatic long-grain basmati rice slow-cooked with tender spiced chicken, served with Mirchi ka Salan & Burani Raita.',
    badge: 'Hot & Fresh'
  },
  {
    id: 'f3',
    name: 'South Indian Tiffin Combo',
    category: 'South Indian',
    station: 'VGL Jhansi Jn (VGLJ)',
    vendor: 'Sagar Ratna Express',
    price: 179,
    rating: 4.6,
    veg: true,
    prepTime: '20 mins',
    desc: '2 Crispy Masala Dosa, 2 Steamed Idlis, 1 Medu Vada, Piping Hot Sambar & Coconut Chutney.',
    badge: 'Light & Healthy'
  },
  {
    id: 'f4',
    name: 'Subz Nizami Veg Biryani',
    category: 'Biryani',
    station: 'Vadodara Jn (BRC)',
    vendor: 'Biryani Blues Rail',
    price: 259,
    rating: 4.5,
    veg: true,
    prepTime: '25 mins',
    desc: 'Assorted garden vegetables marinated in royal spices layered with saffron basmati rice.',
    badge: 'Pure Veg'
  },
  {
    id: 'f5',
    name: 'Punjabi Chole Bhature & Lassi',
    category: 'Snacks',
    station: 'Agra Cantt (AGC)',
    vendor: 'Haldiram’s Rail Express',
    price: 165,
    rating: 4.9,
    veg: true,
    prepTime: '15 mins',
    desc: '2 Fluffy Bhature served with spicy Pindi Chole, pickled onions, green chutney & chilled Sweet Lassi.',
    badge: 'Must Try'
  },
  {
    id: 'f6',
    name: 'Masala Chai Flask (4 Cups) + Samosa',
    category: 'Beverages',
    station: 'All Major Stations',
    vendor: 'Chai Point Rail',
    price: 139,
    rating: 4.7,
    veg: true,
    prepTime: '10 mins',
    desc: 'Hot ginger-cardamom tea in an insulated heat-lock flask accompanied by 2 crispy Punjabi Samosas.',
    badge: 'Express 10m'
  }
];

const COMPLAINT_CATEGORIES = [
  { id: 'cleanliness', label: 'Coach & Washroom Cleanliness', icon: Sparkles, sla: '25 Mins' },
  { id: 'electrical', label: 'AC / Fan / Charging Point', icon: RefreshCw, sla: '30 Mins' },
  { id: 'catering', label: 'Catering & Food Quality', icon: Utensils, sla: '20 Mins' },
  { id: 'security', label: 'Security & RPF Assistance', icon: ShieldAlert, sla: '10 Mins (Priority)' },
  { id: 'maintenance', label: 'Berth / Window / Door Damage', icon: AlertTriangle, sla: '45 Mins' }
];

// ============================================================================
// CUSTOM SASS-INSPIRED CSS & ANIMATED RAILWAY TRACK BACKGROUND COMPONENT
// ============================================================================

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

export default function App() {
  // Active Navigation Module ('home' | 'status' | 'booking' | 'food' | 'complaint' | 'bookings_history')
  const [activeTab, setActiveTab] = useState('home');

  // Toast Notification System
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3800);
  };

  // --------------------------------------------------------------------------
  // MODULE 1: LIVE TRAIN STATUS STATE
  // --------------------------------------------------------------------------
  const [statusQuery, setStatusQuery] = useState('22436');
  const [selectedLiveTrain, setSelectedLiveTrain] = useState(TRAINS_DATA[0]);

  const handleSearchLiveTrain = (queryStr) => {
    const q = (queryStr || statusQuery).trim().toLowerCase();
    const found = TRAINS_DATA.find(
      t => t.number.includes(q) || t.name.toLowerCase().includes(q)
    );
    if (found) {
      setSelectedLiveTrain(found);
      showToast(`Live running status updated for ${found.number} ${found.name}`);
    } else {
      showToast('Train not found in active demo feed. Showing Vande Bharat Express.', 'info');
    }
  };

  // --------------------------------------------------------------------------
  // MODULE 2: TICKET RESERVATION STATE
  // --------------------------------------------------------------------------
  const [searchFrom, setSearchFrom] = useState('NDLS');
  const [searchTo, setSearchTo] = useState('BSB');
  const [journeyDate, setJourneyDate] = useState('2026-12-18');
  const [selectedTrainForBooking, setSelectedTrainForBooking] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [passengers, setPassengers] = useState([
    { id: 1, name: '', age: '', gender: 'Male', berth: 'Lower' }
  ]);
  const [contactMobile, setContactMobile] = useState('9876543210');
  const [bookedTickets, setBookedTickets] = useState([
    {
      pnr: '8429104752',
      trainNumber: '22436',
      trainName: 'Vande Bharat Express',
      from: 'NDLS',
      to: 'BSB',
      date: '2026-12-16',
      depTime: '06:00',
      arrTime: '14:00',
      travelClass: 'CC',
      passengers: [
        { name: 'Aarav Sharma', age: '29', gender: 'Male', seat: 'C4 / 24 (Window)' }
      ],
      totalPaid: 1815,
      status: 'CNF'
    }
  ]);
  const [activeTicketModal, setActiveTicketModal] = useState(null);

  const filteredTrainsForBooking = TRAINS_DATA.filter(
    t => (t.from === searchFrom && t.to === searchTo) || searchFrom === 'ALL'
  );
  // Fallback so user always sees trains even on arbitrary station pairs
  const displayTrainsForBooking =
    filteredTrainsForBooking.length > 0 ? filteredTrainsForBooking : TRAINS_DATA;

  const handleAddPassenger = () => {
    if (passengers.length >= 4) {
      showToast('Maximum 4 passengers allowed per E-Ticket.', 'info');
      return;
    }
    setPassengers([
      ...passengers,
      { id: Date.now(), name: '', age: '', gender: 'Female', berth: 'Window' }
    ]);
  };

  const handleRemovePassenger = (id) => {
    if (passengers.length === 1) return;
    setPassengers(passengers.filter(p => p.id !== id));
  };

  const handlePassengerChange = (id, field, value) => {
    setPassengers(
      passengers.map(p => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const initiateTicketCheckout = () => {
    const invalid = passengers.some(p => !p.name.trim() || !p.age);
    if (invalid) {
      showToast('Please fill in Name and Age for all passengers.', 'error');
      return;
    }
    const unitFare = selectedTrainForBooking.classes[selectedClass].price;
    const baseTotal = unitFare * passengers.length;
    const convenienceFee = 35;
    const gst = Math.round(baseTotal * 0.05);
    const grandTotal = baseTotal + convenienceFee + gst;

    setPaymentContext({
      type: 'TICKET',
      title: `${selectedTrainForBooking.number} - ${selectedTrainForBooking.name}`,
      subtitle: `${selectedTrainForBooking.from} → ${selectedTrainForBooking.to} | Class ${selectedClass} (${passengers.length} Pax)`,
      amount: grandTotal,
      breakdown: [
        { label: `Base Fare (${passengers.length} × ₹${unitFare})`, value: `₹${baseTotal}` },
        { label: 'IRCTC Convenience & PG Fee', value: `₹${convenienceFee}` },
        { label: 'GST (5%)', value: `₹${gst}` }
      ],
      payload: {
        train: selectedTrainForBooking,
        travelClass: selectedClass,
        date: journeyDate,
        passengers: [...passengers],
        totalPaid: grandTotal
      }
    });
  };

  // --------------------------------------------------------------------------
  // MODULE 4: RAILBITE E-CATERING STATE
  // --------------------------------------------------------------------------
  const [foodPnr, setFoodPnr] = useState('8429104752');
  const [foodCoachSeat, setFoodCoachSeat] = useState('C4 / 24');
  const [foodCategory, setFoodCategory] = useState('All');
  const [cart, setCart] = useState([
    { ...FOOD_MENU[0], qty: 1 }
  ]);
  const [foodOrders, setFoodOrders] = useState([]);

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
    showToast(`Added ${item.name} to RailBite tray`);
  };

  const updateCartQty = (id, delta) => {
    setCart(
      cart
        .map(c => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter(c => c.qty > 0)
    );
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const initiateFoodCheckout = () => {
    if (cart.length === 0) {
      showToast('Your RailBite food tray is empty!', 'error');
      return;
    }
    if (!foodPnr.trim() || !foodCoachSeat.trim()) {
      showToast('Please enter PNR and Coach/Seat number for seat delivery.', 'error');
      return;
    }
    const deliveryFee = 20;
    const gst = Math.round(cartSubtotal * 0.05);
    const total = cartSubtotal + deliveryFee + gst;

    setPaymentContext({
      type: 'FOOD',
      title: 'RailBite Seat Delivery Order',
      subtitle: `PNR: ${foodPnr} • Coach/Seat: ${foodCoachSeat}`,
      amount: total,
      breakdown: [
        { label: `Food Items (${cart.reduce((s, i) => s + i.qty, 0)} items)`, value: `₹${cartSubtotal}` },
        { label: 'Seat Packaging & Delivery', value: `₹${deliveryFee}` },
        { label: 'GST (5%)', value: `₹${gst}` }
      ],
      payload: {
        pnr: foodPnr,
        seat: foodCoachSeat,
        items: [...cart],
        totalPaid: total
      }
    });
  };

  // --------------------------------------------------------------------------
  // MODULE 3: SECURE PAYMENT GATEWAY STATE
  // --------------------------------------------------------------------------
  const [paymentContext, setPaymentContext] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'netbanking'
  const [upiId, setUpiId] = useState('passenger@okicici');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8841');
  const [selectedBank, setSelectedBank] = useState('State Bank of India');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const handleCompletePayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);

      if (paymentContext.type === 'TICKET') {
        const generatedPnr = Math.floor(1000000000 + Math.random() * 9000000000).toString();
        const coachPrefix = paymentContext.payload.travelClass === 'SL' ? 'S4' : paymentContext.payload.travelClass === 'CC' ? 'C6' : 'B2';
        const assignedPassengers = paymentContext.payload.passengers.map((p, idx) => ({
          ...p,
          seat: `${coachPrefix} / ${18 + idx} (${p.berth})`
        }));

        const newTicket = {
          pnr: generatedPnr,
          trainNumber: paymentContext.payload.train.number,
          trainName: paymentContext.payload.train.name,
          from: paymentContext.payload.train.from,
          to: paymentContext.payload.train.to,
          date: paymentContext.payload.date,
          depTime: paymentContext.payload.train.depTime,
          arrTime: paymentContext.payload.train.arrTime,
          travelClass: paymentContext.payload.travelClass,
          passengers: assignedPassengers,
          totalPaid: paymentContext.payload.totalPaid,
          status: 'CNF'
        };

        setBookedTickets([newTicket, ...bookedTickets]);
        setSelectedTrainForBooking(null);
        setSelectedClass(null);
        setActiveTicketModal(newTicket);
        showToast(`Payment Successful! E-Ticket Confirmed (PNR: ${generatedPnr})`);
      } else if (paymentContext.type === 'FOOD') {
        const orderId = 'RB-' + Math.floor(100000 + Math.random() * 900000);
        const newOrder = {
          orderId,
          ...paymentContext.payload,
          status: 'Preparing at Station Kitchen',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setFoodOrders([newOrder, ...foodOrders]);
        setCart([]);
        showToast(`Order ${orderId} confirmed! Fresh meal will be delivered to ${paymentContext.payload.seat}.`);
      }

      setPaymentContext(null);
    }, 1500);
  };

  // --------------------------------------------------------------------------
  // MODULE 5: RAILMADAD INSTANT PHOTO COMPLAINT STATE
  // --------------------------------------------------------------------------
  const [complaintCategory, setComplaintCategory] = useState('cleanliness');
  const [complaintTrain, setComplaintTrain] = useState('22436 - Vande Bharat Exp');
  const [complaintSeat, setComplaintSeat] = useState('C4 / 24');
  const [complaintDesc, setComplaintDesc] = useState('');
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const [submittedComplaints, setSubmittedComplaints] = useState([
    {
      refId: 'RM-2026-89412',
      category: 'Coach & Washroom Cleanliness',
      train: '22436 - Vande Bharat Exp',
      seat: 'C2 / 14',
      desc: 'Water spillage near vestibule door needs mopping.',
      status: 'Assigned to On-Board Housekeeping (OBHS)',
      sla: '18 mins remaining',
      time: '10:14 PM',
      hasPhoto: true
    }
  ]);

  // Start Live WebRTC Camera Stream
  const startLiveCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setIsCameraOpen(false);
      // Fallback to native file input with capture="environment"
      showToast('Direct camera access blocked in preview—opening device photo capture.', 'info');
      if (fileInputRef.current) {
        fileInputRef.current.click();
      }
    }
  };

  const stopLiveCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOpen(false);
  };

  const snapPhotoFromCamera = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Stamp Railway Geo-Timestamp Watermark on Evidence Photo
      ctx.fillStyle = 'rgba(7, 11, 20, 0.78)';
      ctx.fillRect(0, canvas.height - 36, canvas.width, 36);
      ctx.fillStyle = '#ff5722';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(
        `SAFARSEVA RAILMADAD • ${complaintTrain.split(' ')[0]} • SEAT ${complaintSeat} • ${new Date().toLocaleTimeString()}`,
        12,
        canvas.height - 13
      );

      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      setCapturedPhoto(dataUrl);
      stopLiveCamera();
      showToast('Geo-tagged photo captured successfully!');
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setCapturedPhoto(event.target.result);
      showToast('Photo evidence attached to complaint.');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitComplaint = (e) => {
    e.preventDefault();
    if (!complaintSeat.trim() || !complaintDesc.trim()) {
      showToast('Please enter Coach/Seat and describe the issue.', 'error');
      return;
    }
    const catObj = COMPLAINT_CATEGORIES.find(c => c.id === complaintCategory);
    const refId = 'RM-2026-' + Math.floor(10000 + Math.random() * 90000);

    const newComplaint = {
      refId,
      category: catObj?.label || 'General Issue',
      train: complaintTrain,
      seat: complaintSeat,
      desc: complaintDesc,
      status: 'Dispatched to On-Board Supervisor & Control Room',
      sla: catObj?.sla || '30 Mins',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      photo: capturedPhoto,
      hasPhoto: Boolean(capturedPhoto)
    };

    setSubmittedComplaints([newComplaint, ...submittedComplaints]);
    setComplaintDesc('');
    setCapturedPhoto(null);
    showToast(`Complaint Registered! Tracking ID: ${refId}`);
  };

  // Cleanup camera stream if user switches tabs
  useEffect(() => {
    if (activeTab !== 'complaint' && isCameraOpen) {
      stopLiveCamera();
    }
  }, [activeTab]);

  // ==========================================================================
  // RENDER HELPERS
  // ==========================================================================

  const navItems = [
    { id: 'home', label: 'Overview', icon: Train },
    { id: 'status', label: 'Live Status', icon: Navigation },
    { id: 'booking', label: 'Book Tickets', icon: Ticket },
    { id: 'food', label: 'RailBite Food', icon: Utensils },
    { id: 'complaint', label: 'RailMadad Snap', icon: Camera }
  ];

  return (
    <div className="min-h-screen relative flex flex-col justify-between">
      <CustomStyles />
      <RailwayBackground />

      {/* ====================================================================
          TOP GLASSMORPHISM NAVIGATION BAR
      ==================================================================== */}
      <header className="sticky top-0 z-40 glass-panel border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-orange-500 via-rose-600 to-amber-500 p-[2px] shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Train className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-orange-300 bg-clip-text text-transparent">
                  Safar<span className="text-orange-500">Seva</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  IRCTC Sync
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Smart Indian Railway Companion
              </p>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-1.5 bg-slate-900/80 p-1.5 rounded-2xl border border-white/10">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-lg shadow-orange-600/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.id === 'food' && cart.length > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 text-[11px] rounded-full bg-white text-orange-600 font-bold">
                      {cart.reduce((s, i) => s + i.qty, 0)}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* My Trips / PNR Wallet Button */}
          <div className="flex items-center space-x-2.5">
            <button
              onClick={() => setActiveTab('bookings_history')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                activeTab === 'bookings_history'
                  ? 'bg-orange-500/20 border-orange-500 text-orange-300'
                  : 'bg-slate-900/90 border-white/10 text-slate-200 hover:border-orange-500/50'
              }`}
            >
              <FileText className="w-4 h-4 text-orange-400" />
              <span className="hidden sm:inline">My Trips & Orders</span>
              <span className="px-1.5 py-0.5 text-[11px] rounded-md bg-orange-500 text-white font-bold">
                {bookedTickets.length + foodOrders.length}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Bottom-of-Header Horizontal Scroll Nav */}
        <div className="lg:hidden flex items-center space-x-2 overflow-x-auto px-4 py-2.5 border-t border-white/5 bg-slate-950/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-md'
                    : 'bg-slate-900/90 text-slate-300 border border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* ====================================================================
          MAIN INTERACTIVE CONTENT AREA
      ==================================================================== */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        
        {/* ------------------------------------------------------------------
            VIEW 0: HERO OVERVIEW & QUICK ACTION HUB
        ------------------------------------------------------------------ */}
        {activeTab === 'home' && (
          <div className="space-y-10">
            {/* Hero Banner */}
            <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-3xl relative z-10 space-y-5">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Live NTES Telemetry • Zero-Wait E-Catering • Instant RailMadad</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                  Every Indian Railway Service on{' '}
                  <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-500 bg-clip-text text-transparent">
                    One Express Track.
                  </span>
                </h1>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                  Track live train running status, check real-time berth availability, book confirmed E-Tickets, order hot meals to your seat, or snap a photo for instant onboard grievance resolution.
                </p>

                {/* Quick Search Bar */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3 max-w-xl">
                  <div className="relative flex-1">
                    <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={statusQuery}
                      onChange={(e) => setStatusQuery(e.target.value)}
                      placeholder="Enter Train No. or Name (e.g., 22436, Rajdhani)"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-950/90 border border-white/15 text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 text-sm"
                    />
                  </div>
                  <button
                    onClick={() => {
                      handleSearchLiveTrain(statusQuery);
                      setActiveTab('status');
                    }}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white font-bold text-sm shadow-lg shadow-orange-600/30 flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    <span>Spot Train Live</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 5 Core Service Module Cards */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                  <span>Passenger Control Center</span>
                </h2>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  Select a service module below
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* Card 1: Live Status */}
                <div
                  onClick={() => setActiveTab('status')}
                  className="glass-card rounded-2xl p-6 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mb-4 text-blue-400 group-hover:scale-110 transition-transform">
                      <Navigation className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1.5">
                      Live Train Status & Timetable
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Real-time GPS running position, platform numbers, arrival/departure logs, and delay predictions.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-blue-400">
                    <span>Track 22436 Vande Bharat</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Card 2: Seat Availability & Reservation */}
                <div
                  onClick={() => setActiveTab('booking')}
                  className="glass-card rounded-2xl p-6 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center mb-4 text-orange-400 group-hover:scale-110 transition-transform">
                      <Ticket className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1.5">
                      Seat Availability & Reservation
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Check live berth quotas across 1A, 2A, 3A, CC & SL classes and generate instant PNR E-Tickets.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-orange-400">
                    <span>Book Confirmed Tickets</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Card 3: RailBite E-Catering */}
                <div
                  onClick={() => setActiveTab('food')}
                  className="glass-card rounded-2xl p-6 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-4 text-emerald-400 group-hover:scale-110 transition-transform">
                      <Utensils className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1.5">
                      RailBite Seat Food Delivery
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Order FSSAI-certified Thalis, Dum Biryani & hot Masala Chai delivered straight to your train berth.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-emerald-400">
                    <span>Browse Station Menus</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Card 4: RailMadad Instant Photo Complaint */}
                <div
                  onClick={() => setActiveTab('complaint')}
                  className="glass-card rounded-2xl p-6 cursor-pointer flex flex-col justify-between group md:col-span-2 lg:col-span-2 border-rose-500/20"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2 max-w-xl">
                      <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-md bg-rose-500/20 text-rose-300 text-xs font-bold">
                        <Camera className="w-3.5 h-3.5" />
                        <span>Live Camera Evidence Portal</span>
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        RailMadad Instant Photo Complaint
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Spotted an uncleaned washroom, faulty AC, or security concern? Snap a live geo-tagged photo directly from your camera to alert On-Board Housekeeping & RPF Control in seconds.
                      </p>
                    </div>
                    <button className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-lg shadow-rose-600/30 whitespace-nowrap self-start sm:self-center">
                      Click Photo & Report
                    </button>
                  </div>
                </div>

                {/* Card 5: Unified Secure Payment & Wallet */}
                <div
                  onClick={() => setActiveTab('bookings_history')}
                  className="glass-card rounded-2xl p-6 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mb-4 text-amber-400 group-hover:scale-110 transition-transform">
                      <CreditCard className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1.5">
                      SafarPay & Digital E-Tickets
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      One-tap UPI QR, Cards & NetBanking checkout with instant downloadable PNR tickets & food receipts.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-amber-400">
                    <span>View {bookedTickets.length} Active E-Ticket(s)</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            VIEW 1: LIVE TRAIN STATUS & TIMETABLE
        ------------------------------------------------------------------ */}
        {activeTab === 'status' && (
          <div className="space-y-6">
            {/* Search & Quick Train Pills */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                    <Navigation className="w-6 h-6 text-orange-500" />
                    <span>Live Train Running Status</span>
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Real-time station stops, platform indicators, and delay telemetry
                  </p>
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                  <input
                    type="text"
                    value={statusQuery}
                    onChange={(e) => setStatusQuery(e.target.value)}
                    placeholder="Train No. or Name..."
                    className="flex-1 md:w-64 px-4 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                  <button
                    onClick={() => handleSearchLiveTrain(statusQuery)}
                    className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm transition-colors"
                  >
                    Track
                  </button>
                </div>
              </div>

              {/* Popular Trains Quick Select */}
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400 mr-1">Active Express Trains:</span>
                {TRAINS_DATA.map((train) => (
                  <button
                    key={train.number}
                    onClick={() => {
                      setStatusQuery(train.number);
                      setSelectedLiveTrain(train);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedLiveTrain.number === train.number
                        ? 'bg-orange-500 text-white'
                        : 'bg-slate-900/90 text-slate-300 border border-white/10 hover:border-orange-500/40'
                    }`}
                  >
                    {train.number} • {train.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Status Telemetry Banner */}
            <div className="glass-panel rounded-2xl p-6 border-l-4 border-l-orange-500">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-code px-2.5 py-1 rounded-md bg-orange-500/20 text-orange-400 font-bold text-sm border border-orange-500/30">
                      #{selectedLiveTrain.number}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      {selectedLiveTrain.name}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        selectedLiveTrain.delayMins === 0
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {selectedLiveTrain.status}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-300">
                    <span className="flex items-center space-x-1.5">
                      <MapPin className="w-4 h-4 text-orange-400" />
                      <span>
                        Current Location: <strong className="text-white">{selectedLiveTrain.currentStation}</strong>
                      </span>
                    </span>
                    <span className="text-slate-600">|</span>
                    <span>
                      Next Halt: <strong className="text-slate-200">{selectedLiveTrain.nextStation}</strong>
                    </span>
                    <span className="text-slate-600">|</span>
                    <span className="font-mono-code text-emerald-400">
                      Speed: {selectedLiveTrain.speed}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSearchFrom(selectedLiveTrain.from);
                    setSearchTo(selectedLiveTrain.to);
                    setActiveTab('booking');
                  }}
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-orange-500 text-white font-semibold text-sm transition-all flex items-center space-x-2 self-start lg:self-center"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Book Seats on This Train</span>
                </button>
              </div>

              {/* Station-by-Station Vertical Timeline */}
              <div className="mt-8 space-y-0">
                {selectedLiveTrain.route.map((stop, idx) => {
                  const isCurrent = stop.status === 'current';
                  const isDeparted = stop.status === 'departed';
                  return (
                    <div key={stop.code} className="relative flex items-start pb-7 last:pb-0">
                      {/* Connecting Track Vertical Line */}
                      {idx !== selectedLiveTrain.route.length - 1 && (
                        <div
                          className={`absolute left-[15px] top-7 bottom-0 w-1 ${
                            isDeparted
                              ? 'bg-emerald-500'
                              : isCurrent
                              ? 'bg-gradient-to-b from-orange-500 to-slate-700'
                              : 'bg-slate-800'
                          }`}
                        />
                      )}

                      {/* Station Node Dot */}
                      <div className="relative z-10 mr-4 mt-1">
                        {isCurrent ? (
                          <div className="w-8 h-8 rounded-full bg-orange-500/30 flex items-center justify-center">
                            <div className="w-4 h-4 rounded-full bg-orange-500 animate-ping absolute" />
                            <Train className="w-4 h-4 text-orange-300 relative z-10" />
                          </div>
                        ) : (
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                              isDeparted
                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                                : 'bg-slate-900 border-slate-600 text-slate-400'
                            }`}
                          >
                            <span className="w-2.5 h-2.5 rounded-full bg-current" />
                          </div>
                        )}
                      </div>

                      {/* Station Card Details */}
                      <div
                        className={`flex-1 rounded-xl p-4 border ${
                          isCurrent
                            ? 'bg-orange-500/10 border-orange-500/40 shadow-lg shadow-orange-500/10'
                            : 'bg-slate-900/60 border-white/5'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-white text-base">
                                {stop.name}
                              </span>
                              <span className="font-mono-code text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                                {stop.code}
                              </span>
                              {isCurrent && (
                                <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-orange-500 text-white">
                                  Train Here
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              Distance: {stop.dist} • Expected Platform #{stop.pf}
                            </p>
                          </div>

                          <div className="flex items-center space-x-5 text-sm">
                            <div>
                              <span className="text-[11px] text-slate-400 block">Arrival</span>
                              <span className="font-mono-code font-bold text-slate-200">{stop.arr}</span>
                            </div>
                            <div>
                              <span className="text-[11px] text-slate-400 block">Departure</span>
                              <span className="font-mono-code font-bold text-white">{stop.dep}</span>
                            </div>
                            <div>
                              <span className="text-[11px] text-slate-400 block">Status</span>
                              <span
                                className={`text-xs font-bold ${
                                  stop.delay === 'On Time' ? 'text-emerald-400' : 'text-amber-400'
                                }`}
                              >
                                {stop.delay}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            VIEW 2: SEAT AVAILABILITY & TICKET RESERVATION
        ------------------------------------------------------------------ */}
        {activeTab === 'booking' && (
          <div className="space-y-6">
            {/* Search Filter Form */}
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
                <Ticket className="w-6 h-6 text-orange-500" />
                <span>IRCTC Seat Availability & E-Ticket Booking</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                    From Station
                  </label>
                  <select
                    value={searchFrom}
                    onChange={(e) => setSearchFrom(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-slate-950 border border-white/15 text-white text-sm focus:outline-none focus:border-orange-500"
                  >
                    {STATIONS.map(st => (
                      <option key={st.code} value={st.code}>
                        {st.name} ({st.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                    To Station
                  </label>
                  <select
                    value={searchTo}
                    onChange={(e) => setSearchTo(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-slate-950 border border-white/15 text-white text-sm focus:outline-none focus:border-orange-500"
                  >
                    {STATIONS.map(st => (
                      <option key={st.code} value={st.code}>
                        {st.name} ({st.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">
                    Journey Date
                  </label>
                  <input
                    type="date"
                    value={journeyDate}
                    onChange={(e) => setJourneyDate(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-slate-950 border border-white/15 text-white text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSelectedTrainForBooking(null);
                      showToast(`Showing available trains for ${journeyDate}`);
                    }}
                    className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white font-bold text-sm shadow-lg shadow-orange-600/25 transition-all"
                  >
                    Search Trains
                  </button>
                </div>
              </div>
            </div>

            {/* Available Trains List */}
            <div className="space-y-4">
              {displayTrainsForBooking.map((train) => {
                const isExpanded = selectedTrainForBooking?.number === train.number;
                return (
                  <div key={train.number} className="glass-panel rounded-2xl p-6 transition-all">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
                      <div>
                        <div className="flex items-center space-x-2.5">
                          <span className="font-mono-code px-2.5 py-0.5 rounded bg-orange-500/20 text-orange-400 text-xs font-bold">
                            {train.number}
                          </span>
                          <h3 className="text-lg sm:text-xl font-bold text-white">
                            {train.name}
                          </h3>
                          <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                            {train.type}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center space-x-4 text-sm text-slate-300">
                          <div>
                            <span className="font-mono-code font-bold text-white text-base">{train.depTime}</span>
                            <span className="ml-1.5 text-slate-400">{train.from}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-slate-400">
                            <span className="w-8 h-[1px] bg-slate-600" />
                            <span>{train.duration}</span>
                            <span className="w-8 h-[1px] bg-slate-600" />
                          </div>
                          <div>
                            <span className="font-mono-code font-bold text-white text-base">{train.arrTime}</span>
                            <span className="ml-1.5 text-slate-400">{train.to}</span>
                          </div>
                        </div>
                      </div>

                      {/* Class Availability Chips */}
                      <div className="flex flex-wrap gap-3">
                        {Object.entries(train.classes).map(([clsCode, info]) => {
                          const isSelected = isExpanded && selectedClass === clsCode;
                          const badgeColor =
                            info.type === 'AVL'
                              ? 'text-emerald-400'
                              : info.type === 'RAC'
                              ? 'text-amber-400'
                              : 'text-rose-400';

                          return (
                            <button
                              key={clsCode}
                              onClick={() => {
                                setSelectedTrainForBooking(train);
                                setSelectedClass(clsCode);
                              }}
                              className={`px-4 py-2.5 rounded-xl border text-left transition-all min-w-[118px] ${
                                isSelected
                                  ? 'bg-orange-500/20 border-orange-500 shadow-md shadow-orange-500/20'
                                  : 'bg-slate-900/90 border-white/10 hover:border-orange-500/50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-white text-sm">{clsCode}</span>
                                <span className="font-mono-code text-xs font-bold text-slate-200">
                                  ₹{info.price}
                                </span>
                              </div>
                              <div className={`text-xs font-bold mt-1 ${badgeColor}`}>
                                {info.status}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Expanded Passenger Form when Class is Selected */}
                    {isExpanded && selectedClass && (
                      <div className="mt-6 pt-2 space-y-5 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <h4 className="text-base font-bold text-orange-400 flex items-center space-x-2">
                            <Users className="w-4 h-4" />
                            <span>
                              Passenger Details • Class {selectedClass} (₹{train.classes[selectedClass].price}/pax)
                            </span>
                          </h4>
                          <button
                            onClick={handleAddPassenger}
                            className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center space-x-1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Passenger</span>
                          </button>
                        </div>

                        <div className="space-y-3">
                          {passengers.map((pax, index) => (
                            <div
                              key={pax.id}
                              className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-slate-950/75 p-3.5 rounded-xl border border-white/10 items-center"
                            >
                              <div className="sm:col-span-5">
                                <input
                                  type="text"
                                  placeholder={`Passenger ${index + 1} Full Name`}
                                  value={pax.name}
                                  onChange={(e) => handlePassengerChange(pax.id, 'name', e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-orange-500"
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <input
                                  type="number"
                                  min="1"
                                  max="110"
                                  placeholder="Age"
                                  value={pax.age}
                                  onChange={(e) => handlePassengerChange(pax.id, 'age', e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-orange-500"
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <select
                                  value={pax.gender}
                                  onChange={(e) => handlePassengerChange(pax.id, 'gender', e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-orange-500"
                                >
                                  <option>Male</option>
                                  <option>Female</option>
                                  <option>Other</option>
                                </select>
                              </div>
                              <div className="sm:col-span-2">
                                <select
                                  value={pax.berth}
                                  onChange={(e) => handlePassengerChange(pax.id, 'berth', e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-orange-500"
                                >
                                  <option>Lower</option>
                                  <option>Middle</option>
                                  <option>Upper</option>
                                  <option>Side Lower</option>
                                  <option>Window</option>
                                </select>
                              </div>
                              <div className="sm:col-span-1 flex justify-end">
                                {passengers.length > 1 && (
                                  <button
                                    onClick={() => handleRemovePassenger(pax.id)}
                                    className="p-2 text-rose-400 hover:bg-rose-500/20 rounded-lg"
                                    title="Remove Passenger"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
                          <div className="flex items-center space-x-3">
                            <span className="text-xs text-slate-400">E-Ticket SMS/WhatsApp:</span>
                            <input
                              type="tel"
                              value={contactMobile}
                              onChange={(e) => setContactMobile(e.target.value)}
                              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-white/15 text-sm text-white w-40 font-mono-code"
                            />
                          </div>

                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => {
                                setSelectedTrainForBooking(null);
                                setSelectedClass(null);
                              }}
                              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={initiateTicketCheckout}
                              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white font-bold text-sm shadow-lg shadow-orange-600/30 flex items-center space-x-2"
                            >
                              <span>Proceed to SafarPay</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            VIEW 3: RAILBITE E-CATERING (FOOD DELIVERY TO SEAT)
        ------------------------------------------------------------------ */}
        {activeTab === 'food' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Columns: PNR Delivery Bar & Menu */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                      <Utensils className="w-6 h-6 text-emerald-400" />
                      <span>RailBite Seat E-Catering</span>
                    </h2>
                    <p className="text-sm text-slate-400 mt-0.5">
                      Fresh, hygienic meals delivered straight to your coach & berth at upcoming stations
                    </p>
                  </div>
                </div>

                {/* Delivery PNR & Coach/Seat Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/75 p-4 rounded-xl border border-white/10">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      10-Digit PNR Number
                    </label>
                    <input
                      type="text"
                      maxLength={10}
                      value={foodPnr}
                      onChange={(e) => setFoodPnr(e.target.value)}
                      placeholder="e.g. 8429104752"
                      className="w-full px-3.5 py-2 rounded-lg bg-slate-900 border border-white/10 text-white font-mono-code text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      Coach & Seat / Berth No.
                    </label>
                    <input
                      type="text"
                      value={foodCoachSeat}
                      onChange={(e) => setFoodCoachSeat(e.target.value)}
                      placeholder="e.g. B2 / 44"
                      className="w-full px-3.5 py-2 rounded-lg bg-slate-900 border border-white/10 text-white font-mono-code text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Category Filter Chips */}
                <div className="mt-5 flex items-center space-x-2 overflow-x-auto pb-1">
                  {['All', 'Thalis', 'Biryani', 'South Indian', 'Snacks', 'Beverages'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setFoodCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        foodCategory === cat
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-900 text-slate-300 border border-white/10 hover:border-emerald-500/40'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Food Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FOOD_MENU.filter(
                  item => foodCategory === 'All' || item.category === foodCategory
                ).map(item => (
                  <div key={item.id} className="glass-card rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center space-x-2">
                          {/* Veg / Non-Veg Indian FSSAI Indicator */}
                          <span
                            className={`w-4 h-4 border flex items-center justify-center rounded-xs ${
                              item.veg ? 'border-emerald-500' : 'border-rose-500'
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                item.veg ? 'bg-emerald-500' : 'bg-rose-500'
                              }`}
                            />
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-orange-500/15 text-orange-300">
                            {item.badge}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-amber-400">★ {item.rating}</span>
                      </div>

                      <h3 className="text-base font-bold text-white mt-2.5">{item.name}</h3>
                      <p className="text-xs text-emerald-400 font-medium mt-0.5">
                        {item.vendor} • {item.station}
                      </p>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                      <div>
                        <span className="font-mono-code text-lg font-extrabold text-white">
                          ₹{item.price}
                        </span>
                        <span className="text-[11px] text-slate-400 block">
                          Prep: {item.prepTime}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/40 font-bold text-xs transition-all flex items-center space-x-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Tray</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Live Meal Tray & Checkout */}
            <div className="lg:col-span-1">
              <div className="glass-panel rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-bold text-white flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="flex items-center space-x-2">
                    <ShoppingBag className="w-5 h-5 text-orange-400" />
                    <span>Your Seat Tray</span>
                  </span>
                  <span className="text-xs font-mono-code text-slate-400">
                    {cart.reduce((s, i) => s + i.qty, 0)} Items
                  </span>
                </h3>

                {cart.length === 0 ? (
                  <div className="py-12 text-center space-y-2">
                    <Utensils className="w-10 h-10 text-slate-600 mx-auto" />
                    <p className="text-sm text-slate-400">Your RailBite food tray is empty.</p>
                    <p className="text-xs text-slate-500">Add hot meals from the station menu!</p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3 max-h-72 overflow-y-auto pr-1">
                    {cart.map(item => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between bg-slate-950/75 p-3 rounded-xl border border-white/5"
                      >
                        <div className="pr-2">
                          <p className="text-sm font-semibold text-white leading-snug">{item.name}</p>
                          <p className="text-xs font-mono-code text-slate-400 mt-0.5">
                            ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
                          </p>
                        </div>

                        <div className="flex items-center space-x-1.5 bg-slate-900 rounded-lg p-1 border border-white/10">
                          <button
                            onClick={() => updateCartQty(item.id, -1)}
                            className="p-1 text-slate-300 hover:text-white"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                          <button
                            onClick={() => updateCartQty(item.id, 1)}
                            className="p-1 text-slate-300 hover:text-white"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {cart.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5 text-sm">
                    <div className="flex justify-between text-slate-400">
                      <span>Item Subtotal</span>
                      <span className="font-mono-code text-slate-200">₹{cartSubtotal}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Seat Delivery Fee</span>
                      <span className="font-mono-code text-slate-200">₹20</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>GST (5%)</span>
                      <span className="font-mono-code text-slate-200">
                        ₹{Math.round(cartSubtotal * 0.05)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-white/10">
                      <span>Grand Total</span>
                      <span className="font-mono-code text-emerald-400">
                        ₹{cartSubtotal + 20 + Math.round(cartSubtotal * 0.05)}
                      </span>
                    </div>

                    <button
                      onClick={initiateFoodCheckout}
                      className="w-full mt-3 py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center space-x-2"
                    >
                      <span>Pay & Order to Seat</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            VIEW 4: RAILMADAD INSTANT PHOTO COMPLAINT PORTAL
        ------------------------------------------------------------------ */}
        {activeTab === 'complaint' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 7 Columns: Photo Capture & Complaint Submission Form */}
            <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-6">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold mb-2">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Direct On-Board Supervisor & RPF Escalation</span>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  RailMadad Snap & Resolve
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Click a live photo of the issue or upload an image. Our system auto-stamps your train & seat telemetry for rapid action.
                </p>
              </div>

              <form onSubmit={handleSubmitComplaint} className="space-y-5">
                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                    1. Select Issue Category
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {COMPLAINT_CATEGORIES.map((cat) => {
                      const Icon = cat.icon;
                      const active = complaintCategory === cat.id;
                      return (
                        <button
                          type="button"
                          key={cat.id}
                          onClick={() => setComplaintCategory(cat.id)}
                          className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                            active
                              ? 'bg-rose-500/20 border-rose-500 text-white'
                              : 'bg-slate-950/70 border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center space-x-2.5">
                            <Icon className={`w-4 h-4 ${active ? 'text-rose-400' : 'text-slate-400'}`} />
                            <span className="text-xs font-semibold">{cat.label}</span>
                          </div>
                          <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-slate-900 text-slate-400">
                            {cat.sla}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Train & Seat Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">
                      2. Train Number / Name
                    </label>
                    <select
                      value={complaintTrain}
                      onChange={(e) => setComplaintTrain(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white text-sm"
                    >
                      {TRAINS_DATA.map(t => (
                        <option key={t.number} value={`${t.number} - ${t.name}`}>
                          {t.number} - {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">
                      3. Coach & Berth / Seat No.
                    </label>
                    <input
                      type="text"
                      value={complaintSeat}
                      onChange={(e) => setComplaintSeat(e.target.value)}
                      placeholder="e.g. B2 / 32 or Washroom Near D1"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white text-sm font-mono-code"
                    />
                  </div>
                </div>

                {/* Camera Capture / Photo Evidence Box */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                    4. Click Live Photo Evidence
                  </label>

                  {/* Hidden File Input for Mobile Camera / Gallery */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <canvas ref={canvasRef} className="hidden" />

                  {isCameraOpen ? (
                    <div className="relative rounded-2xl overflow-hidden bg-black border-2 border-rose-500">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute bottom-3 inset-x-0 flex items-center justify-center space-x-3">
                        <button
                          type="button"
                          onClick={snapPhotoFromCamera}
                          className="px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-lg flex items-center space-x-2"
                        >
                          <Camera className="w-4 h-4" />
                          <span>Capture Geo-Photo</span>
                        </button>
                        <button
                          type="button"
                          onClick={stopLiveCamera}
                          className="px-4 py-2.5 rounded-full bg-slate-900/90 text-slate-200 text-xs font-semibold border border-white/20"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : capturedPhoto ? (
                    <div className="relative rounded-2xl overflow-hidden border border-emerald-500/40 bg-slate-950">
                      <img
                        src={capturedPhoto}
                        alt="Complaint Evidence"
                        className="w-full h-60 object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setCapturedPhoto(null)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/85 text-white hover:bg-rose-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="px-4 py-2 bg-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Photo Evidence Verified & Ready for Dispatch</span>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={startLiveCamera}
                        className="p-5 rounded-2xl border-2 border-dashed border-rose-500/45 bg-rose-500/10 hover:bg-rose-500/20 text-white flex flex-col items-center justify-center space-y-2 transition-all cursor-pointer"
                      >
                        <div className="w-11 h-11 rounded-full bg-rose-500/25 flex items-center justify-center text-rose-400">
                          <Camera className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-bold">Open Camera & Click Photo</span>
                        <span className="text-[11px] text-slate-400">Auto-stamps Train & Timestamp</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="p-5 rounded-2xl border-2 border-dashed border-white/15 bg-slate-950/60 hover:border-orange-500/40 text-slate-200 flex flex-col items-center justify-center space-y-2 transition-all cursor-pointer"
                      >
                        <div className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center text-orange-400">
                          <Upload className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-bold">Upload Existing Photo</span>
                        <span className="text-[11px] text-slate-400">JPG, PNG from device gallery</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Brief Description */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">
                    5. Describe Issue Briefly
                  </label>
                  <textarea
                    rows={3}
                    value={complaintDesc}
                    onChange={(e) => setComplaintDesc(e.target.value)}
                    placeholder="Provide brief details so railway staff can bring the right tools or supplies..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/15 text-white text-sm focus:outline-none focus:border-rose-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-700 hover:to-orange-700 text-white font-extrabold text-sm shadow-lg shadow-rose-600/30 transition-all"
                >
                  Submit Instant RailMadad Report
                </button>
              </form>
            </div>

            {/* Right 5 Columns: Live Grievance Status Tracker */}
            <div className="lg:col-span-5 space-y-4">
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white flex items-center justify-between mb-4">
                  <span>Live Complaint Tracker</span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                    24×7 Control Active
                  </span>
                </h3>

                <div className="space-y-4">
                  {submittedComplaints.map((comp) => (
                    <div
                      key={comp.refId}
                      className="p-4 rounded-xl bg-slate-950/85 border border-white/10 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded bg-rose-500/20 text-rose-300">
                          {comp.refId}
                        </span>
                        <span className="text-xs text-slate-400">{comp.time}</span>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white">{comp.category}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {comp.train} • <strong className="text-slate-200">{comp.seat}</strong>
                        </p>
                      </div>

                      {comp.photo && (
                        <img
                          src={comp.photo}
                          alt="Submitted Evidence"
                          className="w-full h-32 object-cover rounded-lg border border-white/10"
                        />
                      )}

                      <p className="text-xs text-slate-300 bg-slate-900/90 p-2.5 rounded-lg">
                        “{comp.desc}”
                      </p>

                      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-emerald-400 font-semibold flex items-center space-x-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{comp.status}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            VIEW 5: MY TRIPS, DIGITAL E-TICKETS & FOOD ORDERS WALLET
        ------------------------------------------------------------------ */}
        {activeTab === 'bookings_history' && (
          <div className="space-y-8">
            {/* Booked E-Tickets Section */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                <Ticket className="w-6 h-6 text-orange-500" />
                <span>Confirmed Digital E-Tickets ({bookedTickets.length})</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {bookedTickets.map((tkt) => (
                  <div key={tkt.pnr} className="glass-panel rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[11px] uppercase text-slate-400 block">PNR Number</span>
                        <span className="font-mono-code text-lg font-extrabold text-orange-400">
                          {tkt.pnr}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                        STATUS: {tkt.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {tkt.trainNumber} • {tkt.trainName}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Journey Date: <strong className="text-slate-200">{tkt.date}</strong> • Class{' '}
                        <strong className="text-slate-200">{tkt.travelClass}</strong>
                      </p>
                    </div>

                    <div className="flex items-center justify-between bg-slate-950/75 p-3.5 rounded-xl border border-white/10">
                      <div>
                        <span className="font-mono-code text-base font-bold text-white">{tkt.from}</span>
                        <span className="text-xs text-slate-400 block">{tkt.depTime}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-orange-500" />
                      <div className="text-right">
                        <span className="font-mono-code text-base font-bold text-white">{tkt.to}</span>
                        <span className="text-xs text-slate-400 block">{tkt.arrTime}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase text-slate-400">
                        Passengers & Allotted Berths
                      </span>
                      {tkt.passengers.map((p, i) => (
                        <div key={i} className="flex justify-between text-xs text-slate-200">
                          <span>
                            {i + 1}. {p.name} ({p.age}/{p.gender[0]})
                          </span>
                          <span className="font-mono-code font-bold text-emerald-400">{p.seat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        Paid via SafarPay: <strong className="text-white">₹{tkt.totalPaid}</strong>
                      </span>
                      <button
                        onClick={() => setActiveTicketModal(tkt)}
                        className="px-3.5 py-1.5 rounded-lg bg-orange-500/20 hover:bg-orange-500 text-orange-300 hover:text-white text-xs font-bold transition-all"
                      >
                        View Boarding Pass
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RailBite Food Orders Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center space-x-2">
                <Utensils className="w-5 h-5 text-emerald-400" />
                <span>RailBite E-Catering Orders ({foodOrders.length})</span>
              </h2>

              {foodOrders.length === 0 ? (
                <div className="glass-panel rounded-2xl p-8 text-center">
                  <p className="text-sm text-slate-400">No active e-catering orders yet.</p>
                  <button
                    onClick={() => setActiveTab('food')}
                    className="mt-3 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                  >
                    Order Meals to Seat
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {foodOrders.map((ord) => (
                    <div key={ord.orderId} className="glass-panel rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-code text-sm font-bold text-emerald-400">
                          {ord.orderId}
                        </span>
                        <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-semibold">
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Delivery Seat: <strong className="text-white">{ord.seat}</strong> (PNR: {ord.pnr})
                      </p>
                      <div className="text-xs text-slate-400 space-y-1">
                        {ord.items.map((it, i) => (
                          <div key={i} className="flex justify-between">
                            <span>
                              {it.qty} × {it.name}
                            </span>
                            <span>₹{it.price * it.qty}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 border-t border-white/10 flex justify-between text-xs font-bold text-white">
                        <span>Total Paid</span>
                        <span className="font-mono-code text-emerald-400">₹{ord.totalPaid}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          SECURE PAYMENT GATEWAY MODAL (SAFARP-PAY)
      ==================================================================== */}
      {paymentContext && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel rounded-3xl max-w-lg w-full p-6 sm:p-7 border border-orange-500/30 shadow-2xl space-y-5 relative">
            <button
              onClick={() => !isProcessingPayment && setPaymentContext(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-900 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                SafarPay 256-Bit Encrypted Checkout
              </span>
              <h3 className="text-xl font-extrabold text-white mt-1">{paymentContext.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{paymentContext.subtitle}</p>
            </div>

            {/* Fare / Order Breakdown */}
            <div className="bg-slate-950/85 rounded-2xl p-4 border border-white/10 space-y-2 text-xs">
              {paymentContext.breakdown.map((row, idx) => (
                <div key={idx} className="flex justify-between text-slate-300">
                  <span>{row.label}</span>
                  <span className="font-mono-code">{row.value}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-white/10 flex justify-between text-base font-extrabold text-white">
                <span>Payable Amount</span>
                <span className="font-mono-code text-orange-400">₹{paymentContext.amount}</span>
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                Select Payment Mode
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                  { id: 'card', label: 'Credit/Debit', icon: CreditCard },
                  { id: 'netbanking', label: 'NetBanking', icon: Building2 }
                ].map((m) => {
                  const Icon = m.icon;
                  const active = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex flex-col items-center space-y-1 transition-all ${
                        active
                          ? 'bg-orange-500/20 border-orange-500 text-white'
                          : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-orange-400" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment Method Specific Inputs */}
            {paymentMethod === 'upi' && (
              <div className="bg-slate-950/70 p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-24 h-24 rounded-xl bg-white p-2 flex items-center justify-center shrink-0">
                  <QrCode className="w-full h-full text-slate-950" />
                </div>
                <div className="flex-1 w-full space-y-2">
                  <p className="text-xs text-slate-300">
                    Scan QR with GPay, PhonePe, Paytm or enter UPI ID:
                  </p>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/15 text-xs text-white font-mono-code"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="bg-slate-950/70 p-4 rounded-xl border border-white/10 space-y-3">
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/15 text-xs text-white font-mono-code"
                  placeholder="Card Number"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    defaultValue="09/29"
                    className="px-3 py-2 rounded-lg bg-slate-900 border border-white/15 text-xs text-white font-mono-code"
                    placeholder="MM/YY"
                  />
                  <input
                    type="password"
                    defaultValue="842"
                    className="px-3 py-2 rounded-lg bg-slate-900 border border-white/15 text-xs text-white font-mono-code"
                    placeholder="CVV"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div className="bg-slate-950/70 p-4 rounded-xl border border-white/10">
                <select
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white"
                >
                  <option>State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Punjab National Bank</option>
                </select>
              </div>
            )}

            <button
              onClick={handleCompletePayment}
              disabled={isProcessingPayment}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-60"
            >
              {isProcessingPayment ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Bank Transaction...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Pay ₹{paymentContext.amount} Securely</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          DIGITAL E-TICKET / BOARDING PASS MODAL
      ==================================================================== */}
      {activeTicketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel rounded-3xl max-w-md w-full p-6 border border-orange-500/40 shadow-2xl space-y-5 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Train className="w-5 h-5 text-orange-500" />
                <span className="font-extrabold text-white text-base">
                  SafarSeva Electronic Reservation Slip
                </span>
              </div>
              <button
                onClick={() => setActiveTicketModal(null)}
                className="p-1.5 rounded-full bg-slate-900 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-950/90 rounded-2xl p-5 border border-white/10 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase text-slate-400 block">PNR NUMBER</span>
                  <span className="font-mono-code text-xl font-extrabold text-orange-400">
                    {activeTicketModal.pnr}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase text-slate-400 block">CLASS</span>
                  <span className="font-mono-code text-base font-bold text-white">
                    {activeTicketModal.travelClass}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm font-bold text-white">
                  {activeTicketModal.trainNumber} - {activeTicketModal.trainName}
                </p>
                <p className="text-xs text-slate-400">Date: {activeTicketModal.date}</p>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <span className="text-xl font-extrabold text-white">{activeTicketModal.from}</span>
                  <span className="text-xs text-slate-400 block">Dep: {activeTicketModal.depTime}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-orange-500" />
                <div className="text-right">
                  <span className="text-xl font-extrabold text-white">{activeTicketModal.to}</span>
                  <span className="text-xs text-slate-400 block">Arr: {activeTicketModal.arrTime}</span>
                </div>
              </div>

              <div className="ticket-divider pt-4 space-y-2">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  Confirmed Passenger(s)
                </span>
                {activeTicketModal.passengers.map((p, idx) => (
                  <div key={idx} className="flex justify-between text-xs">
                    <span className="text-white font-medium">
                      {p.name} ({p.age}/{p.gender[0]})
                    </span>
                    <span className="font-mono-code font-bold text-emerald-400">{p.seat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex items-center justify-between">
                <div className="w-16 h-16 bg-white p-1.5 rounded-lg">
                  <QrCode className="w-full h-full text-slate-950" />
                </div>
                <div className="text-right text-xs text-slate-400">
                  <p>Valid with Govt. Photo ID</p>
                  <p className="text-emerald-400 font-bold mt-0.5">
                    Total Fare Paid: ₹{activeTicketModal.totalPaid}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                showToast('Digital E-Ticket saved to your device!');
                setActiveTicketModal(null);
              }}
              className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Save E-Ticket PDF</span>
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          GLOBAL TOAST NOTIFICATION BANNER
      ==================================================================== */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-bounce">
          <div
            className={`px-4 py-3 rounded-2xl shadow-2xl border flex items-center space-x-3 text-xs sm:text-sm font-semibold backdrop-blur-xl ${
              toast.type === 'error'
                ? 'bg-rose-950/95 border-rose-500 text-rose-200'
                : toast.type === 'info'
                ? 'bg-slate-900/95 border-amber-500 text-amber-200'
                : 'bg-emerald-950/95 border-emerald-500 text-emerald-200'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 backdrop-blur-md py-5 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <Train className="w-4 h-4 text-orange-500" />
            <span>
              <strong className="text-slate-200">SafarSeva</strong> • Next-Gen Indian Railway Passenger Suite
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Emergency Helpline: <strong className="text-rose-400 font-mono-code">139</strong></span>
            <span>•</span>
            <span>RPF Security: <strong className="text-orange-400 font-mono-code">182</strong></span>
          </div>
        </div>
      </footer>
    </div>
  );
}