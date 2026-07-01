// app/sections/ContactSection.tsx
"use client";
import { useState } from "react";
import { BsInstagram, BsLinkedin, BsGithub } from "react-icons/bs";
import { Mail, MapPin, Clock, ArrowRight } from "lucide-react";

// Definisikan interface props untuk menerima parameter bahasa dari komponen induk
interface ContactSectionProps {
  lang: "en" | "id";
}

export default function ContactSection({ lang }: Readonly<ContactSectionProps>) {
  // Kumpulan data teks dalam 2 versi bahasa
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const content = {
    en: {
      badge: "Get In Touch",
      title: "Let's Collaborate.",
      description: "Have an exciting idea, a freelance project, or just want to say hi? Drop me a message through the form or reach out directly on socials.",
      cardTitle: "Contact Information",
      labelEmail: "My Email",
      labelLocation: "Location",
      labelResponse: "Response Time",
      valResponse: "Less than 24 Hours",
      socialTitle: "Connect on Socials",
      formName: "Full Name",
      formEmail: "Email Address",
      formMessage: "Your Message",
      phMessage: "Hi, let's discuss a new project...",
      btnSubmit: "Send Message",
    },
    id: {
      badge: "Hubungi Saya",
      title: "Mari Berkolaborasi.",
      description: "Punya ide menarik, proyek freelance, atau sekadar ingin menyapa? Kirim pesan lewat form atau hubungi saya langsung via kanal sosial.",
      cardTitle: "Informasi Kontak",
      labelEmail: "Email saya",
      labelLocation: "Lokasi",
      labelResponse: "Waktu Respons",
      valResponse: "Kurang dari 24 Jam",
      socialTitle: "Hubungkan ke Sosial Media",
      formName: "Nama Lengkap",
      formEmail: "Alamat Email",
      formMessage: "Pesan Anda",
      phMessage: "Halo, mari diskusikan proyek baru...",
      btnSubmit: "Kirim Pesan",
    }
  };

  const t = content[lang];

  const socials = [
    { name: "GitHub", href: "https://github.com/mbadox45", icon: <BsGithub size={18} />, color: "hover:text-zinc-900 dark:hover:text-white" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/rio-teguh-ardiarta-52a021116/", icon: <BsLinkedin size={18} />, color: "hover:text-blue-500" },
    { name: "Instagram", href: "https://www.instagram.com/rtardiarta/profilecard/?igsh=bWM0a3dvOWZxbXgx", icon: <BsInstagram size={18} />, color: "hover:text-pink-500" },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Email tujuan (ganti dengan email asli Anda)
    const targetEmail = "alex.tytyd@example.com"; 
    
    // Format subjek dan isi body email secara otomatis
    const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );

    // Trigger browser untuk membuka email client
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="py-6 max-w-4xl relative">
      {/* Glow ambient background */}
      <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header Section */}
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

      {/* Grid Layout 2 Kolom */}
      <div className="grid md:grid-cols-5 gap-10 items-start">
        
        {/* KOLOM KIRI: INFO KONTAK & SOSIAL MEDIA */}
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-zinc-500/5 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 space-y-6 shadow-xs">
            <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">{t.cardTitle}</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-500 mt-0.5">
                  <Mail size={16} />
                </div>
                <div>
                  <span className="text-zinc-400 block text-xs">{t.labelEmail}</span>
                  <a href="mailto:alex.tytyd@example.com" className="font-medium text-zinc-700 dark:text-zinc-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                    rioteguhard@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <div className="p-2 rounded-lg bg-violet-500/10 text-violet-500 mt-0.5">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="text-zinc-400 block text-xs">{t.labelLocation}</span>
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">Medan, Indonesia</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 mt-0.5">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-zinc-400 block text-xs">{t.labelResponse}</span>
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">{t.valResponse}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Connect */}
          <div className="px-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">{t.socialTitle}</h4>
            <div className="flex gap-2">
              {socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl bg-zinc-500/5 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 text-zinc-500 transition-all duration-200 shadow-xs flex items-center justify-center ${social.color} hover:border-zinc-300 dark:hover:border-zinc-700`}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* KOLOM KANAN: FORM PESAN */}
        <form className="md:col-span-3 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-[11px] font-bold block mb-2 uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              {t.formName}
            </label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-3 rounded-xl bg-zinc-500/5 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm" 
              placeholder="John Doe" 
              required
            />
          </div>
          <div>
            <label className="text-[11px] font-bold block mb-2 uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              {t.formEmail}
            </label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-3 rounded-xl bg-zinc-500/5 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm" 
              placeholder="john@example.com" 
              required
            />
          </div>
          <div>
            <label className="text-[11px] font-bold block mb-2 uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              {t.formMessage}
            </label>
            <textarea 
              rows={4} 
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full p-3 rounded-xl bg-zinc-500/5 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm resize-none" 
              placeholder={t.phMessage} 
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full group py-3.5 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-600 hover:to-violet-700 text-white rounded-xl font-medium shadow-md shadow-cyan-500/10 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-sm"
          >
            {t.btnSubmit}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

      </div>
    </div>
  );
}