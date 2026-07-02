// app/sections/HomeSection.tsx
"use client";
import { motion, Variants } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";

// Definisikan interface props untuk menerima parameter bahasa dari komponen induk
interface HomeSectionProps {
  lang: "en" | "id";
  onNavigate: (section: string) => void;
}

export default function HomeSection({ lang, onNavigate }: Readonly<HomeSectionProps>) {
  // Kumpulan data teks dalam 2 versi bahasa
  const content = {
    en: {
      badge: "Available for Hire / Freelance Projects",
      greeting: "Hi there, I'm",
      subtitle: "Building Next-Gen Web Experiences.",
      description: "I am a Frontend Engineer specializing in building high-quality, interactive, and performance-oriented web applications with a modern aesthetic.",
      btnProjects: "View My Projects",
      btnContact: "Contact Me",
      statExp: "Years Experience",
      statProj: "Projects Completed",
      statClient: "Satisfaction Rate",
    },
    id: {
      badge: "Tersedia untuk Pekerjaan / Proyek Freelance",
      greeting: "Halo, saya",
      subtitle: "Membangun Pengalaman Web Masa Depan.",
      description: "Saya seorang Frontend Engineer yang berfokus pada pembuatan aplikasi web bermutu tinggi, interaktif, dan berorientasi pada performa dengan estetika modern.",
      btnProjects: "Lihat Projek Saya",
      btnContact: "Hubungi Saya",
      statExp: "Tahun Pengalaman",
      statProj: "Proyek Selesai",
      statClient: "Tingkat Kepuasan",
    }
  };

  const t = content[lang];

  // Data metrik statis dengan label dinamis multibahasa
  const stats = [
    { value: "3+", label: t.statExp },
    { value: "20+", label: t.statProj },
    { value: "99%", label: t.statClient },
  ];

  // Konfigurasi animasi untuk framer-motion (Stagger effect)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.div 
      className="flex flex-col justify-center min-h-[85vh] relative py-12 md:py-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      
      {/* Elemen Dekoratif Latar Belakang (Aksen Glow) */}
      <div className="absolute top-1/4 -right-10 w-72 h-72 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-10 w-72 h-72 bg-fuchsia-500/10 dark:bg-fuchsia-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* 1. Badge Status Komponen Modern */}
      <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide w-fit mb-6 shadow-[0_0_15px_rgba(16,185,129,0.05)]">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        {t.badge}
      </motion.div>

      {/* 2. Bagian Teks Utama */}
      <motion.span variants={itemVariants} className="text-cyan-500 font-semibold tracking-wider uppercase text-sm mb-3 block drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]">
        {t.greeting}
      </motion.span>
      
      <motion.h1 variants={itemVariants} className="text-4xl md:text-7xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-700 dark:from-zinc-50 dark:via-zinc-200 dark:to-zinc-400 bg-clip-text text-transparent">
        Rio Teguh Ardiarta
      </motion.h1>
      
      <motion.h2 variants={itemVariants} className="text-2xl md:text-4xl font-bold mb-6 tracking-tight bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(168,85,247,0.1)]">
        {t.subtitle}
      </motion.h2>
      
      <motion.p variants={itemVariants} className="text-zinc-600 dark:text-zinc-400 max-w-xl mb-10 leading-relaxed text-base md:text-lg">
        {t.description}
      </motion.p>

      {/* 3. Barisan Tombol Aksi (Dual CTA Button) */}
      <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-14">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate("projects")}
          className="group px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-600 hover:to-violet-700 text-white rounded-xl font-medium shadow-lg shadow-cyan-500/20 dark:shadow-violet-500/10 hover:shadow-xl transition-all duration-300 flex items-center gap-2"
        >
          {t.btnProjects}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate("contact")}
          className="group px-6 py-3.5 rounded-xl font-medium bg-zinc-500/5 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 text-zinc-800 dark:text-zinc-200 transition-all duration-300 shadow-sm flex items-center gap-2"
        >
          {t.btnContact}
          <MessageSquare size={16} className="text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors" />
        </motion.button>
      </motion.div>

      {/* 4. Bagian Statistik Angka (Metrik) */}
      <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 md:gap-8 max-w-xl border-t border-zinc-200/60 dark:border-zinc-800/60 pt-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col">
            <span className="text-2xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-zinc-50 dark:to-zinc-400 bg-clip-text text-transparent">
              {stat.value}
            </span>
            <span className="text-xs md:text-sm font-medium text-zinc-400 dark:text-zinc-500 mt-1">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>

    </motion.div>
  );
}