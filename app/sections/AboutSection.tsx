// app/sections/AboutSection.tsx
"use client";
import { User, Cpu, Briefcase, GraduationCap } from "lucide-react";

// Definisikan interface props untuk menerima parameter bahasa dari komponen induk
interface AboutSectionProps {
  lang: "en" | "id";
}

export default function AboutSection({ lang }: Readonly<AboutSectionProps>) {
  // Kumpulan data teks dalam 2 versi bahasa
  const content = {
    en: {
      badge: "Get to Know Me",
      title: "About Me.",
      storyTitle: "My Story",
      storyP1: "I am a web developer who is passionate about transforming complex problems into intuitive, responsive, and beautiful user experiences. My fascination with web technologies stems from a deep curiosity about how data can be brought to life using fluid micro-interactions and transitions.",
      storyP2: "In my spare time, I dedicate myself to exploring client-side performance optimization techniques, modern clean architecture patterns, and creating interactive animations using Framer Motion.",
      personalInfo: "Personal Info",
      location: "Location",
      education: "Education",
      degree: "B.S. in Telecommunications Engineering",
      skillsTitle: "Skills & Technologies",
      experienceTitle: "Professional Experience",
    },
    id: {
      badge: "Kenali Saya Lebih Dekat",
      title: "Tentang Saya.",
      storyTitle: "Cerita Saya",
      storyP1: "Saya seorang pengembang web yang sangat suka mengubah masalah kompleks menjadi desain antarmuka yang intuitif, responsif, dan indah. Ketertarikan saya di dunia web bermula dari rasa penasaran bagaimana data dapat disajikan dengan transisi animasi yang memanjakan mata pengguna.",
      storyP2: "Di waktu luang, saya mendedikasikan waktu untuk mengeksplorasi teknik optimasi performa client-side, arsitektur kode modern, serta eksperimen micro-interaction menggunakan Framer Motion.",
      personalInfo: "Informasi Pribadi",
      location: "Lokasi",
      education: "Pendidikan",
      degree: "S1 Teknik Telekomunikasi",
      skillsTitle: "Keahlian & Teknologi",
      experienceTitle: "Pengalaman Profesional",
    }
  };

  const skillCategories = [
    {
      title: "Frontend Development",
      items: ["Vue.js", "Vite", "Next.js", "React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux Toolkit"],
    },
    {
      title: "Backend & Database",
      items: ["Laravel", "Python", "FastAPI", "Node.js", "Express", "RESTful API", "Prisma ORM", "MongoDB", "PostgreSQL", "MySQL"],
    },
    {
      title: "Tools & Ecosystem",
      items: ["Git & GitHub", "VS Code", "Vercel", "Docker", "Postman", "Webpack"],
    },
  ];

  const experiences = {
    en: [
      {
        role: "Tax Specialist",
        company: "Industri Nabati Lestari, PT",
        period: "2025 - Present",
        desc: "Responsible for managing and optimizing the company's tax-related processes, ensuring compliance with local and international tax regulations. Collaborate with cross-functional teams to implement efficient tax strategies and provide insights for financial planning.",
      },
      {
        role: "Software Engineer",
        company: "Industri Nabati Lestari, PT",
        period: "2021 - 2025",
        desc: "Developed and maintained internal web applications for the company, focusing on performance optimization, responsive design, and user experience enhancements.  Implemented new features and resolved bugs in collaboration with cross-functional teams, ensuring timely delivery of high-quality software solutions.",
      },
      {
        role: "Full Stack Developer",
        company: "Indonesia Comnets Plus, PT",
        period: "2019 - 2021",
        desc: "Built and maintained web applications, collaborating with cross-functional teams to deliver high-quality software solutions. Implemented new features, optimized performance, and ensured responsive design across various devices.",
      },
      {
        role: "IT Support",
        company: "Infomedia Solusi Humanika, PT",
        period: "2018 - 2019",
        desc: "Provided technical support and troubleshooting for internal systems and applications. Assisted in the deployment and maintenance of IT infrastructure, ensuring smooth operation and minimal downtime for end-users.",
      },
      {
        role: "RF Engineer",
        company: "Global One Solusindo, PT",
        period: "2018 - 2019",
        desc: "Responsible for the design, implementation, and maintenance of radio frequency (RF) systems and components in 2G, 3G, and 4G networks. Collaborated with cross-functional teams to ensure optimal performance and reliability of RF solutions.",
      },
    ],
    id: [
      {
        role: "Tax Specialist",
        company: "Industri Nabati Lestari, PT",
        period: "2025 - Present",
        desc: "Bertanggung jawab atas pengelolaan dan optimasi proses terkait pajak perusahaan, memastikan kepatuhan terhadap regulasi pajak lokal dan internasional. Bekerja sama dengan tim lintas fungsi untuk menerapkan strategi pajak yang efisien dan memberikan wawasan untuk perencanaan keuangan.",
      },
      {
        role: "Software Engineer",
        company: "Industri Nabati Lestari, PT",
        period: "2021 - 2025",
        desc: "Mengembangkan dan memelihara aplikasi web internal perusahaan, dengan fokus pada optimasi kinerja, desain responsif, dan peningkatan pengalaman pengguna. Mengimplementasikan fitur baru dan memperbaiki bug dalam kolaborasi dengan tim lintas fungsi, memastikan pengiriman solusi perangkat lunak berkualitas tinggi secara tepat waktu.",
      },
      {
        role: "Full Stack Developer",
        company: "Indonesia Comnets Plus, PT",
        period: "2019 - 2021",
        desc: "Membangun dan memelihara aplikasi web, bekerja sama dengan tim lintas fungsi untuk memberikan solusi perangkat lunak berkualitas tinggi. Mengimplementasikan fitur baru, mengoptimalkan kinerja, dan memastikan desain responsif di berbagai perangkat.",
      },
      {
        role: "IT Support",
        company: "Infomedia Solusi Humanika, PT",
        period: "2018 - 2019",
        desc: "Memberikan dukungan teknis dan pemecahan masalah untuk sistem dan aplikasi internal. Membantu dalam penyebaran dan pemeliharaan infrastruktur TI, memastikan operasi yang lancar dan waktu henti minimal bagi pengguna akhir.",
      },
      {
        role: "RF Engineer",
        company: "Global One Solusindo, PT",
        period: "2018 - 2019",
        desc: "Bertanggung jawab atas desain, implementasi, dan pemeliharaan sistem dan komponen frekuensi radio (RF) pada jaringan 2G, 3G, dan 4G Huawei Infrastructure. Bekerja sama dengan tim lintas fungsi untuk memastikan kinerja dan keandalan solusi RF yang optimal.",
      },
    ]
  };

  // Mengambil teks berdasarkan prop bahasa yang dilempar dari parent component
  const t = content[lang];

  return (
    <div className="space-y-14 py-6 max-w-4xl relative">
      {/* Efek glow ambient lembut di latar belakang */}
      <div className="absolute top-1/3 -right-20 w-64 h-64 bg-cyan-500/5 rounded-full blur-[90px] pointer-events-none" />

      {/* HEADER SECTION */}
      <div>
        <span className="text-cyan-500 font-semibold tracking-wider uppercase text-xs mb-2 block drop-shadow-[0_0_8px_rgba(34,211,238,0.2)]">
          {t.badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8">
          {t.title}
        </h2>
      </div>

      {/* 1. MY STORY (GRID LAYOUT) */}
      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5 text-zinc-800 dark:text-zinc-200 font-bold text-lg mb-2">
            <User size={20} className="text-cyan-500" />
            <h3>{t.storyTitle}</h3>
          </div>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {t.storyP1}
          </p>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {t.storyP2}
          </p>
        </div>

        {/* Concise Personal Info Sidebar */}
        <div className="p-5 rounded-2xl bg-zinc-500/5 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {t.personalInfo}
          </div>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-zinc-400 block text-xs">{t.location}</span>
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Medan, Indonesia</span>
            </div>
            <div>
              <span className="text-zinc-400 block text-xs">Email</span>
              <span className="font-medium text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer break-all">rioteguhard@gmail.com</span>
            </div>
            <div>
              <span className="text-zinc-400 block text-xs">{t.education}</span>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 mt-0.5">
                <GraduationCap size={16} className="text-zinc-400" />
                {t.degree}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SKILLS CATEGORIES */}
      <div className="space-y-6">
        <div className="flex items-center gap-2.5 text-zinc-800 dark:text-zinc-200 font-bold text-lg">
          <Cpu size={20} className="text-cyan-400" />
          <h3>{t.skillsTitle}</h3>
        </div>
        
        <div className="grid sm:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-2xl bg-zinc-500/5 dark:bg-zinc-900/40 border border-zinc-200/60 dark:border-zinc-800/60 shadow-sm"
            >
              <h4 className="text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-3 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                {category.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:border-cyan-400/40 dark:hover:border-fuchsia-500/40 transition-colors shadow-2xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. TIMELINE LAYOUT EXPERIENCE */}
      <div className="space-y-6">
        <div className="flex items-center gap-2.5 text-zinc-800 dark:text-zinc-200 font-bold text-lg">
          <Briefcase size={20} className="text-violet-500" />
          <h3>{t.experienceTitle}</h3>
        </div>

        <div className="border-l-2 border-cyan-500/30 dark:border-cyan-400/20 pl-6 space-y-8 ml-3">
          {experiences[lang].map((exp, index) => (
            <div key={index} className="relative group">
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[32px] top-1.5 w-3 h-3 bg-zinc-200 dark:bg-zinc-800 border-2 border-cyan-500 dark:border-cyan-400 rounded-full group-hover:bg-cyan-500 transition-colors shadow-[0_0_8px_rgba(34,211,238,0.4)]" />
              
              <div className="space-y-1">
                <h4 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                  {exp.role}
                </h4>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-400 dark:text-zinc-500 font-medium">
                  <span className="text-zinc-700 dark:text-zinc-300 font-semibold">{exp.company}</span>
                  <span>—</span>
                  <span>{exp.period}</span>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-2.5 max-w-2xl">
                  {exp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}