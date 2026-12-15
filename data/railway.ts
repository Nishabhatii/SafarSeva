import { Sparkles, RefreshCw, Utensils, ShieldAlert, AlertTriangle } from 'lucide-react';

export const STATIONS = [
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

export const TRAINS_DATA = [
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

export const FOOD_MENU = [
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

export const COMPLAINT_CATEGORIES = [
  { id: 'cleanliness', label: 'Coach & Washroom Cleanliness', icon: Sparkles, sla: '25 Mins' },
  { id: 'electrical', label: 'AC / Fan / Charging Point', icon: RefreshCw, sla: '30 Mins' },
  { id: 'catering', label: 'Catering & Food Quality', icon: Utensils, sla: '20 Mins' },
  { id: 'security', label: 'Security & RPF Assistance', icon: ShieldAlert, sla: '10 Mins (Priority)' },
  { id: 'maintenance', label: 'Berth / Window / Door Damage', icon: AlertTriangle, sla: '45 Mins' }
];

