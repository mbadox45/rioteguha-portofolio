// app/page.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./components/Sidebar";

// Mengimpor modul seksi yang baru saja dipisah
import HomeSection from "./sections/HomeSection";
import AboutSection from "./sections/AboutSection";
import ProjectsSection from "./sections/ProjectsSection";
import ContactSection from "./sections/ContactSection";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [lang, setLang] = useState<"en" | "id">("en");

  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.3 } },
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col md:flex-row">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} lang={lang} setLang={setLang} />
      
      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-6 md:p-12 pt-24 md:pt-12 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            className="max-w-4xl mx-auto w-full"
          >
            {activeSection === "home" && <HomeSection lang={lang} onNavigate={setActiveSection} />}
            {activeSection === "about" && <AboutSection lang={lang}/>}
            {activeSection === "projects" && <ProjectsSection lang={lang} />}
            {activeSection === "contact" && <ContactSection lang={lang} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}