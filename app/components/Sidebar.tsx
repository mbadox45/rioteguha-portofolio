// app/components/Sidebar.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Briefcase, Mail, Menu, X, Languages } from "lucide-react";

// Definisikan interface props agar bisa dikendalikan secara global dari root page
interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  lang: "en" | "id";
  setLang: (lang: "en" | "id") => void;
}

interface SidebarContentProps extends SidebarProps {
  setIsOpen: (isOpen: boolean) => void;
}

function SidebarContent({ activeSection, setActiveSection, lang, setLang, setIsOpen }: Readonly<SidebarContentProps>) {
  // Teks menu navigasi dalam 2 versi bahasa
  const labels = {
    en: { home: "Home", about: "About", projects: "Projects", contact: "Contact" },
    id: { home: "Beranda", about: "Tentang", projects: "Proyek", contact: "Kontak" }
  };

  const menuItems = [
    { id: "home", label: labels[lang].home, icon: Home },
    { id: "about", label: labels[lang].about, icon: User },
    { id: "projects", label: labels[lang].projects, icon: Briefcase },
    { id: "contact", label: labels[lang].contact, icon: Mail },
  ];

  return (
    <div className="relative flex flex-col h-full justify-between p-6 bg-zinc-950">
      
      {/* Border Hologram Samping */}
      <div className="hidden md:block absolute top-0 right-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-violet-600 opacity-40 shadow-[0_0_15px_rgba(168,85,247,0.4)]" />

      {/* Logo */}
      <div>
        <h1 className="text-xl font-bold tracking-wider bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(168,85,247,0.2)]">
          RTARDIARTA.
        </h1>
      </div>

      {/* Nav Links */}
      <nav className="flex flex-col gap-4 my-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setIsOpen(false);
              }}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all group relative ${
                isActive 
                  ? "text-cyan-400 font-semibold" 
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/10 rounded-xl border border-cyan-400/30 shadow-[inset_0_0_8px_rgba(34,211,238,0.2)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon size={20} className={isActive ? "text-cyan-500 animate-pulse" : "group-hover:text-cyan-400 transition-colors"} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* CONTROLS (Language Switcher Only) */}
      <div className="flex flex-col gap-3">
        <button
          onClick={() => setLang(lang === "en" ? "id" : "en")}
          className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/40 border border-zinc-700/30 text-zinc-300 hover:border-fuchsia-500/50 transition-all min-h-[44px] shadow-sm"
        >
          <span className="text-xs font-medium tracking-wide uppercase opacity-70">
            {lang === 'en' ? 'Language' : 'Bahasa'}
          </span>
          <div className="flex items-center gap-1.5 text-cyan-400 font-semibold text-xs">
            <Languages size={16} />
            <span>{lang === "en" ? "EN" : "ID"}</span>
          </div>
        </button>
      </div>

    </div>
  );
}

export default function Sidebar({ activeSection, setActiveSection, lang, setLang }: Readonly<SidebarProps>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block fixed top-0 left-0 h-screen w-64 z-40 bg-transparent">
        <SidebarContent activeSection={activeSection} setActiveSection={setActiveSection} lang={lang} setLang={setLang} setIsOpen={setIsOpen} />
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 w-full bg-zinc-950/80 backdrop-blur-md z-40 border-b border-zinc-800/50 p-4 flex justify-between items-center">
        <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
          PORTFOLIO.
        </h1>
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-zinc-200 p-1 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="md:hidden fixed top-0 left-0 h-screen w-64 z-50 bg-zinc-950 border-r border-cyan-500/20 shadow-2xl"
          >
            <SidebarContent activeSection={activeSection} setActiveSection={setActiveSection} lang={lang} setLang={setLang} setIsOpen={setIsOpen} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}