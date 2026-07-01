// app/components/Sidebar.tsx
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Home, User, Briefcase, Mail, Sun, Moon, Menu, X, Languages } from "lucide-react";

// Tambahkan definisi lang dan setLang ke dalam props agar bisa dikendalikan secara global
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
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Teks menu navigasi dalam 2 versi bahasa
  const labels = {
    en: { home: "Home", about: "About", projects: "Projects", contact: "Contact", mode: "Mode" },
    id: { home: "Beranda", about: "Tentang", projects: "Proyek", contact: "Kontak", mode: "Mode" }
  };

  const menuItems = [
    { id: "home", label: labels[lang].home, icon: Home },
    { id: "about", label: labels[lang].about, icon: User },
    { id: "projects", label: labels[lang].projects, icon: Briefcase },
    { id: "contact", label: labels[lang].contact, icon: Mail },
  ];

  return (
    <div className="relative flex flex-col h-full justify-between p-6 bg-transparent backdrop-blur-sm">
      
      {/* Border Hologram */}
      <div className="hidden md:block absolute top-0 right-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-violet-600 opacity-60 dark:opacity-40 shadow-[0_0_10px_rgba(34,211,238,0.5)] dark:shadow-[0_0_15px_rgba(168,85,247,0.4)]" />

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
                  ? "text-cyan-500 dark:text-cyan-400 font-semibold" 
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 dark:from-cyan-500/20 dark:to-fuchsia-500/10 rounded-xl border border-cyan-500/30 dark:border-cyan-400/30 shadow-[inset_0_0_8px_rgba(34,211,238,0.2)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon size={20} className={isActive ? "text-cyan-500 animate-pulse" : "group-hover:text-cyan-400 transition-colors"} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* CONTROLS (Language & Theme Toggle) */}
      <div className="flex flex-col gap-3">
        {/* --- TOMBOL PENGUBAH BAHASA (LANGUAGE SWITCHER) --- */}
        <button
          onClick={() => setLang(lang === "en" ? "id" : "en")}
          className="flex items-center justify-between p-3 rounded-xl bg-zinc-500/5 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/30 text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/50 dark:hover:border-fuchsia-500/50 transition-all min-h-[44px] shadow-sm"
        >
          <span className="text-xs font-medium tracking-wide uppercase opacity-70">{lang === 'en' ? 'Language' : 'Bahasa'}</span>
          <div className="flex items-center gap-1.5 text-cyan-500 dark:text-cyan-400 font-semibold text-xs">
            <Languages size={16} />
            <span>{lang === "en" ? "EN" : "ID"}</span>
          </div>
        </button>

        {/* --- TOMBOL THEME TOGGLE --- */}
        {/* <button
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="flex items-center justify-between p-3 rounded-xl bg-zinc-500/5 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/30 text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/50 dark:hover:border-fuchsia-500/50 transition-all min-h-[44px] shadow-sm"
        >
          <span className="text-xs font-medium tracking-wide uppercase opacity-70">{labels[lang].mode}</span>
          {mounted ? (
            resolvedTheme === "dark" ? (
              <Sun size={18} className="text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]" />
            ) : (
              <Moon size={18} className="text-violet-500 drop-shadow-[0_0_6px_rgba(139,92,246,0.4)]" />
            )
          ) : (
            <div className="w-[18px] h-[18px]" />
          )}
        </button> */}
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
      <header className="md:hidden fixed top-0 left-0 w-full bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md z-40 border-b border-zinc-200/80 dark:border-zinc-800/50 p-4 flex justify-between items-center">
        <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">PORTFOLIO.</h1>
        <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-800 dark:text-zinc-200 p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800">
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
            className="md:hidden fixed top-0 left-0 h-screen w-64 z-50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg border-r border-cyan-500/20 shadow-2xl"
          >
            <SidebarContent activeSection={activeSection} setActiveSection={setActiveSection} lang={lang} setLang={setLang} setIsOpen={setIsOpen} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}