"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronRight } from "lucide-react";
import Image from "next/image";

const KATEGORI = ["Semua", "Bencana", "Pendidikan", "Kesehatan", "Lingkungan"];

const DUMMY_NEWS = [
  {
    id: 1,
    title: "Donasi Kesehatan untuk Pak Budi",
    category: "Kesehatan",
    description: "Pak Budi membutuhkan bantuan biaya operasi segera setelah mengalami kecelakaan kerja. Mari kita bantu ringankan beban keluarganya...",
    imageUrl: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=600",
    date: "20 Mei 2026"
  },
  {
    id: 2,
    title: "Pembangunan Sekolah di Pelosok Desa",
    category: "Pendidikan",
    description: "Anak-anak di desa Sukamaju terpaksa belajar di bawah tenda karena sekolah mereka roboh. Yayasan Al-Ikhlas menginisiasi penggalangan dana...",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600",
    date: "18 Mei 2026"
  },
  {
    id: 3,
    title: "Bantuan Bencana Banjir Bandang",
    category: "Bencana",
    description: "Banjir bandang telah menyapu puluhan rumah. Para korban saat ini berada di pengungsian dan sangat membutuhkan logistik, makanan siap saji...",
    imageUrl: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&q=80&w=600",
    date: "15 Mei 2026"
  },
  {
    id: 4,
    title: "Penghijauan Hutan Lindung",
    category: "Lingkungan",
    description: "Mari bersama-sama kita tanam 1000 pohon untuk menghijaukan kembali area hutan yang gundul akibat pembalakan liar...",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600",
    date: "10 Mei 2026"
  }
];

export default function Berita() {
  const [activeKategori, setActiveKategori] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNews, setSelectedNews] = useState<typeof DUMMY_NEWS[0] | null>(null);

  const filteredNews = DUMMY_NEWS.filter(news => {
    const matchCategory = activeKategori === "Semua" || news.category === activeKategori;
    const matchSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        news.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <div className="bg-brand-600 py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Berita Terkini</h1>
        <p className="text-brand-100 max-w-2xl mx-auto">
          Informasi penyaluran donasi dan program-program terbaru dari Yayasan Al-Ikhlas.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Filter & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center">
            {KATEGORI.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveKategori(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeKategori === cat 
                    ? "bg-brand-500 text-white shadow-md" 
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              placeholder="Cari Berita..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 dark:text-white transition-shadow"
            />
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          </div>
        </div>

        {/* News Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredNews.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="col-span-full text-center py-20 text-slate-500"
              >
                Tidak ada berita yang ditemukan.
              </motion.div>
            )}
            
            {filteredNews.map((news) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={news.id}
                onClick={() => setSelectedNews(news)}
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800 cursor-pointer group flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 animate-pulse" />
                  <img 
                    src={news.imageUrl} 
                    alt={news.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {news.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col grow">
                  <span className="text-xs text-slate-400 font-medium mb-3">{news.date}</span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 mb-6">
                    {news.description}
                  </p>
                  <div className="mt-auto flex items-center text-brand-600 dark:text-brand-400 font-medium text-sm group-hover:underline">
                    Baca Selengkapnya
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal Detail Berita */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedNews(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-72 w-full">
                <img src={selectedNews.imageUrl} alt={selectedNews.title} className="w-full h-full object-cover" />
                <button 
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
                >
                  ✕
                </button>
              </div>
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {selectedNews.category}
                  </span>
                  <span className="text-sm text-slate-500">{selectedNews.date}</span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                  {selectedNews.title}
                </h2>
                <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                  <p>{selectedNews.description}</p>
                  <p>
                    Tim Yayasan Al-Ikhlas saat ini sedang berupaya untuk mengumpulkan dana agar bantuan dapat segera disalurkan. Kami mengajak seluruh elemen masyarakat untuk turut serta membantu mereka yang sedang kesulitan.
                  </p>
                  <p>Setiap Rupiah yang Anda donasikan akan sangat berarti bagi mereka. Jangan tunda niat baik Anda, mari berdonasi hari ini!</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
