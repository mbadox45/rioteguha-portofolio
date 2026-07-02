// app/sections/ProjectsSection.tsx
"use client";
import { ExternalLink, GitGraph, Folder } from "lucide-react";

// Definisikan interface props untuk sinkronisasi bahasa global
interface ProjectsSectionProps {
  lang: "en" | "id";
}

export default function ProjectsSection({ lang }: Readonly<ProjectsSectionProps>) {
  // Kumpulan teks statis dalam 2 versi bahasa
  const content = {
    en: {
      badge: "My Works",
      title: "Projects.",
      description: "A collection of web applications I have designed and built. Each project represents a real-world challenge solved with clean architecture.",
      featured: "Featured",
    },
    id: {
      badge: "Karya Saya",
      title: "Proyek.",
      description: "Koleksi aplikasi web yang saya rancang dan bangun. Setiap proyek merepresentasikan tantangan nyata yang diselesaikan dengan arsitektur kode bersih.",
      featured: "Unggulan",
    }
  };

  const t = content[lang];

  // Data proyek dengan deskripsi dinamis multibahasa
  const projects = [
    { 
      title: "INL Edge Dashboard", 
      desc: {
        en: "Modern analytics system with interactive charts, real-time sales & production data management, and KPBN CPO Price integration.",
        id: "Sistem analytics modern dengan grafik interaktif, manajemen data penjualan & produksi secara real-time, dan integrasi Harga CPO KPBN."
      },
      tech: ["Vue.js", "Tailwind CSS", "Recharts", "Laravel", "PostgreSQL"],
      github: "https://github.com/mbadox45/DashboardINL",
      demo: "https://dashboard-inl.vercel.app/",
      isFeatured: false 
    },
    { 
      title: "AI Image Generator", 
      desc: {
        en: "SaaS website to generate AI-based images using OpenAI DALL-E API, complete with a user credit system.",
        id: "Situs web SaaS untuk generate gambar berbasis kecerdasan buatan menggunakan API OpenAI DALL-E, lengkap dengan sistem kredit pengguna."
      },
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com",
      demo: "https://demo.com",
      isFeatured: false 
    },
    { 
      title: "Crypto Wallet Tracker", 
      desc: {
        en: "Browser extension and web app to monitor crypto asset movements and live market trends via public API integration.",
        id: "Ekstensi browser dan web app untuk memantau pergerakan aset kripto serta tren harga pasar secara real-time melalui integrasi API publik."
      },
      tech: ["TypeScript", "Next.js", "Zustand", "CoinGecko API"],
      github: "https://github.com",
      demo: "https://demo.com",
      isFeatured: false 
    },
  ];

  return (
    <div className="py-6 max-w-4xl relative">
      {/* Glow effect dekoratif di latar belakang */}
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-fuchsia-500/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header Utama Section */}
      <div className="mb-10">
        <span className="text-cyan-500 font-semibold tracking-wider uppercase text-xs mb-2 block drop-shadow-[0_0_8px_rgba(34,211,238,0.2)]">
          {t.badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          {t.title}
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl leading-relaxed">
          {t.description}
        </p>
      </div>

      {/* Grid Konten Proyek */}
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <div 
            key={i} 
            className={`group relative p-6 rounded-2xl bg-zinc-500/5 dark:bg-zinc-900/40 border transition-all duration-300 shadow-sm flex flex-col justify-between hover:-translate-y-1 ${
              project.isFeatured 
                ? "border-cyan-500/30 dark:border-cyan-400/30 shadow-[0_0_20px_rgba(34,211,238,0.05)]" 
                : "border-zinc-200 dark:border-zinc-800 hover:border-cyan-400/50 dark:hover:border-fuchsia-500/50"
            }`}
          >
            <div>
              {/* Bagian Top Card: Icon Folder & Meta Info */}
              <div className="flex justify-between items-center mb-5">
                <Folder size={24} className={project.isFeatured ? "text-cyan-500" : "text-zinc-400 group-hover:text-cyan-400 transition-colors"} />
                
                {project.isFeatured && (
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 rounded-full">
                    {t.featured}
                  </span>
                )}
              </div>

              {/* Judul & Deskripsi Proyek */}
              <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-700 dark:from-zinc-50 dark:via-zinc-200 dark:to-zinc-300 bg-clip-text text-transparent group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed">
                {project.desc[lang]}
              </p>
            </div>

            {/* Bagian Bottom Card: Tech Stack & Link Aksi */}
            <div>
              {/* Pill Tech Stack */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((t, index) => (
                  <span 
                    key={index} 
                    className="text-[11px] font-medium px-2.5 py-1 bg-zinc-500/5 dark:bg-zinc-800/60 border border-zinc-200/30 dark:border-zinc-700/30 rounded-md text-zinc-500 dark:text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Tautan Eksternal */}
              <div className="flex items-center gap-4 border-t border-zinc-200/50 dark:border-zinc-800/50 pt-4">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  <GitGraph size={15} />
                  Repository
                </a>
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline transition-colors ml-auto"
                >
                  Live Demo
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}