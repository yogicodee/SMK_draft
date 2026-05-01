/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu,
  X,
  ChevronRight,
  School,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Calendar,
  MessageSquare,
  Building2,
  Briefcase
} from 'lucide-react';
import { DynamicIcon } from './components/DynamicIcon';

// --- Types ---
interface Major {
  id: string;
  name: string;
  short: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
}

interface Extracurricular {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  image: string;
}

interface Stat {
  label: string;
  value: string;
  icon: string;
}

interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  image: string;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <School className="w-8 h-8 text-blue-600" />
            <span className="font-display font-bold text-xl tracking-tight text-gray-900">SMK Blitar</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Beranda</a>
            <a href="#about" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Profil</a>
            <a href="#majors" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Jurusan</a>
            <a href="#ekstra" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Ekstrakurikuler</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Kontak</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-gray-100 px-4 py-4 space-y-4"
          >
            <a href="#home" onClick={() => setIsOpen(false)} className="block text-gray-600 font-medium">Beranda</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block text-gray-600 font-medium">Tentang</a>
            <a href="#ekstra" onClick={() => setIsOpen(false)} className="block text-gray-600 font-medium">Ekstrakurikuler</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block text-gray-600 font-medium">Kontak</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1920"
        alt="School Hero"
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
    </div>
    
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-blue-700 text-white text-xs font-bold uppercase tracking-wider mb-6">
          Pusat Unggulan Vokasi Blitar
        </span>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Keahlian Nyata, <br />
          <span className="text-blue-400">Masa Depan Terbuka.</span>
        </h1>
        <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
          SMK Blitar berdedikasi melahirkan praktisi profesional yang siap kerja dan berwirausaha melalui pelatihan berbasis industri dan kompetensi global.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#majors" className="px-8 py-4 bg-blue-700 text-white font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
            Lihat Program Keahlian <ChevronRight className="w-5 h-5" />
          </a>
          <a href="#ekstra" className="px-8 py-4 bg-white text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition-all flex items-center justify-center">
            Ekstrakurikuler
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-6">Ekselerasi Karir Bersama SMK Blitar</h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            SMK Blitar bukan sekadar tempat belajar, melainkan jembatan menuju dunia profesional. Dengan kurikulum yang diselaraskan dengan kebutuhan industri (Link and Match), kami melatih kompetensi teknis dan soft skill yang esensial.
          </p>
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Siap Kerja</h4>
                <p className="text-sm text-gray-500">Lulusan kami telah bekerja di berbagai perusahaan ternama.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-700">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Teaching Factory</h4>
                <p className="text-sm text-gray-500">Lingkungan belajar yang mensimulasikan atmosfer industri nyata.</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
              alt="Students Learning" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-blue-600 p-8 rounded-3xl text-white hidden sm:block shadow-xl">
            <div className="text-4xl font-bold mb-1">15+</div>
            <div className="text-sm font-medium opacity-80 uppercase tracking-widest">Tahun Pengalaman</div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Majors = ({ majors }: { majors: Major[] }) => (
  <section id="majors" className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">Program Keahlian Unggulan</h2>
        <p className="text-gray-500 text-lg italic">
          "Pilih jalur suksesmu sesuai dengan minat dan passion."
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {majors.map((major, idx) => (
          <motion.div
            key={major.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className={`w-14 h-14 ${major.bgColor} ${major.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <DynamicIcon name={major.icon} className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{major.name}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">{major.description}</p>
            <div className="text-xs font-bold uppercase tracking-widest text-blue-700 opacity-60">
              {major.short} SPECIALIST
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const IndustryPartners = () => (
  <section className="py-20 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-md">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">Mitra Industri Terpercaya</h2>
          <p className="text-gray-500">Kami bekerja sama dengan puluhan perusahaan ternama untuk menjamin kualitas penempatan kerja siswa.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-10 opacity-40 grayscale group-hover:grayscale-0 transition-all">
          <div className="font-display text-2xl font-black italic">TELKOM</div>
          <div className="font-display text-2xl font-black italic">ASTRA</div>
          <div className="font-display text-2xl font-black italic">MICROSOFT</div>
          <div className="font-display text-2xl font-black italic">HONDA</div>
        </div>
      </div>
    </div>
  </section>
);

const StatsBoard = ({ stats }: { stats: Stat[] }) => (
  <section className="py-12 bg-blue-700">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="text-center text-white"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 mb-4">
              <DynamicIcon name={stat.icon} className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl font-bold font-display mb-1">{stat.value}</div>
            <div className="text-blue-100 text-sm font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const NewsSection = ({ news }: { news: NewsItem[] }) => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">Berita & Pengumuman</h2>
          <p className="text-gray-500">Ikuti perkembangan terbaru mengenai kegiatan, prestasi, dan informasi penting dari SMK Blitar.</p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-blue-700 font-bold hover:gap-3 transition-all mt-6 md:mt-0">
          Lihat Semua Berita <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {news.map((item, idx) => (
          <motion.article 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-video rounded-2xl overflow-hidden mb-6 relative">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur text-blue-700 text-xs font-bold rounded-lg shadow-sm">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
              <Calendar className="w-4 h-4" />
              <span>{item.date}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-2">
              {item.title}
            </h3>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Budi Santoso',
      role: 'Alumni RPL - Software Engineer at Gojek',
      content: 'Kurikulum SMK Blitar sangat relevan dengan industri. Saya merasa siap kerja begitu lulus.',
      avatar: 'https://i.pravatar.cc/150?u=budi'
    },
    {
      name: 'Siti Aminah',
      role: 'Alumni TKJ - Network Admin at Telkom',
      content: 'Fasilitas laboratorium yang lengkap di SMK Blitar sangat membantu eksplorasi skill teknis saya.',
      avatar: 'https://i.pravatar.cc/150?u=siti'
    }
  ];

  return (
    <section className="py-24 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold mb-4">Apa Kata Alumni?</h2>
          <p className="text-gray-400">Success story dari mereka yang pernah menimba ilmu di sini.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 p-10 rounded-3xl border border-gray-700 relative"
            >
              <MessageSquare className="absolute top-6 right-6 w-8 h-8 text-blue-600/20" />
              <p className="text-lg italic text-gray-300 mb-8">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-blue-600" />
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-xs text-blue-400 font-medium">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExtracurricularCard = ({ activity, index }: { activity: Extracurricular, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500"
    >
      <div className="h-48 overflow-hidden relative">
        <img 
          src={activity.image} 
          alt={activity.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute top-4 left-4 p-3 rounded-2xl text-white ${activity.color}`}>
          <DynamicIcon name={activity.icon} className="w-5 h-5" />
        </div>
      </div>
      <div className="p-8">
        <h3 className="font-display text-2xl font-bold text-gray-900 mb-3">{activity.name}</h3>
        <p className="text-gray-500 leading-relaxed mb-6">
          {activity.description}
        </p>
        <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
          Selengkapnya <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

const Extracurriculars = ({ items }: { items: Extracurricular[] }) => (
  <section id="ekstra" className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">Eksplorasi Minat & Bakat</h2>
        <p className="text-gray-500 text-lg">
          Kami menyediakan berbagai wadah ekstrakurikuler untuk mendukung pengembangan diri siswa di luar jam akademik.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((activity, idx) => (
          <ExtracurricularCard key={activity.id} activity={activity} index={idx} />
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="bg-gray-900 text-gray-400 py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 text-white mb-6">
            <School className="w-8 h-8 text-blue-500" />
            <span className="font-display font-bold text-xl">SMK Blitar</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Pusat pendidikan vokasi terkemuka di Blitar. Mencetak lulusan yang mandiri, kompeten, dan siap bersaing di pasar global.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Tautan Cepat</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
            <li><a href="#ekstra" className="hover:text-white transition-colors">Ekstrakurikuler</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Penerimaan Siswa</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Program</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Akademik</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Olah Raga</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Kesenian</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Sains & Teknologi</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Hubungi Kami</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span>Jl. Merdeka No. 123, Blitar, Jawa Timur, Indonesia</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span>(0342) 888-999</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span>humas@smkblitar.sch.id</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-gray-800 text-center text-xs">
        <p>© 2026 SMK Blitar. Seluruh hak cipta dilindungi undang-undang.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [majors, setMajors] = useState<Major[]>([]);
  const [extras, setExtras] = useState<Extracurricular[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [majorsRes, extrasRes, statsRes, newsRes] = await Promise.all([
          fetch('/api/school/majors'),
          fetch('/api/school/extracurriculars'),
          fetch('/api/school/stats'),
          fetch('/api/school/news')
        ]);

        const [majorsData, extrasData, statsData, newsData] = await Promise.all([
          majorsRes.json(),
          extrasRes.json(),
          statsRes.json(),
          newsRes.json()
        ]);

        setMajors(majorsData);
        setExtras(extrasData);
        setStats(statsData);
        setNews(newsData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <StatsBoard stats={stats} />
        <IndustryPartners />
        <About />
        <Majors majors={majors} />
        <NewsSection news={news} />
        <Extracurriculars items={extras} />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
