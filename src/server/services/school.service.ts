import { 
  Code, Cpu, Settings, Monitor, 
  Map, ShieldCheck, Dribbble, Trophy, Music, Microscope, Heart,
  Users, Building2, Award, TrendingUp
} from 'lucide-react';

// NOTE: In a real app, these would come from a database like Firestore
// But for "Clean Code" structure, we abstract the data fetching here.

export const fetchAllMajors = () => [
  {
    id: 'rpl',
    name: 'Rekayasa Perangkat Lunak',
    short: 'RPL',
    description: 'Mempelajari pengembangan software, aplikasi web, dan mobile serta database management.',
    icon: 'Code',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    id: 'tkj',
    name: 'Teknik Komputer & Jaringan',
    short: 'TKJ',
    description: 'Fokus pada instalasi jaringan, server, keamanan siber, dan troubleshooting hardware.',
    icon: 'Cpu',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50'
  },
  {
    id: 'tkr',
    name: 'Teknik Kendaraan Ringan',
    short: 'TKR',
    description: 'Pusat pembelajaran mekanik otomotif modern, perawatan, dan perbaikan kendaraan.',
    icon: 'Settings',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50'
  },
  {
    id: 'mm',
    name: 'Multimedia',
    short: 'MM',
    description: 'Eksplorasi desain grafis, videografi, fotografi, dan animasi digital kreatif.',
    icon: 'Monitor',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  }
];

export const fetchAllExtracurriculars = () => [
  {
    id: 'pramuka',
    name: 'Pramuka',
    description: 'Membangun karakter, kepemimpinan, dan kemandirian melalui kegiatan kepanduan yang seru.',
    icon: 'Map',
    color: 'bg-orange-500',
    image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'paskibra',
    name: 'Paskibra',
    description: 'Melatih kedisiplinan dan rasa nasionalisme melalui baris-berbaris yang presisi.',
    icon: 'ShieldCheck',
    color: 'bg-red-600',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800'
  }
  // ... more could be added
];

export const fetchStats = () => [
  { label: 'Siswa Aktif', value: '1.200+', icon: 'Users' },
  { label: 'Mitra Industri', value: '45+', icon: 'Building2' },
  { label: 'Tenaga Pendidik', value: '80+', icon: 'Award' },
  { label: 'Lulusan Terserap', value: '92%', icon: 'TrendingUp' },
];

export const fetchNews = () => [
  {
    id: 1,
    title: 'SMK Blitar Juara 1 LKS Tingkat Provinsi',
    date: '15 April 2026',
    category: 'Prestasi',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800'
  }
];
