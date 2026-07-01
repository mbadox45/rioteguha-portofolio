// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// Impor ThemeProvider yang sudah kita buat sebelumnya
import { ThemeProvider } from "./components/ThemeProvider"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rio Teguh A - Portfolio",
  description: "Building Next-Gen Web Experiences",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Atur attribute supressHydrationWarning agar tidak memicu warning hidrasi pada tag html
    <html lang="en" suppressHydrationWarning>
      {/* Tambahkan class 'bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50' 
        pada body agar background utama otomatis berganti saat tombol mode ditekan.
      */}
      <body className={`${inter.className} bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-300 min-h-screen`}>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="system" 
          enableSystem
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}