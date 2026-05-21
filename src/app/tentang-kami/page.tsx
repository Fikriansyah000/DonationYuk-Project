"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Target, Building2 } from "lucide-react";

export default function TentangKami() {
  const [activeTab, setActiveTab] = useState("profil");

  const tabs = [
    { id: "profil", label: "Profil Kami", icon: Building2 },
    { id: "visimisi", label: "Visi & Misi", icon: Target },
    { id: "pengurus", label: "Pengurus", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Banner */}
      <div className="bg-brand-600 py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Tentang Kami</h1>
        <p className="text-brand-100 max-w-2xl mx-auto">
          Mengenal lebih dekat Yayasan Al-Ikhlas, visi misi kami, dan orang-orang di balik layar yang berdedikasi untuk membantu sesama.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-md font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-brand-500 text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-brand-500"}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div
          className="rounded-xl p-8 shadow-md border border-gray-200 min-h-100 transition-colors duration-500 overflow-hidden"
          style={{
            background: activeTab === "pengurus"
              ? "linear-gradient(135deg, #F5F7FB 0%, #EEF2FF 50%, #F0F9FF 100%)"
              : "#ffffff",
          }}
        >
          <AnimatePresence mode="wait">
            {activeTab === "profil" && (
              <motion.div
                key="profil"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Profil Kami</h2>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <img 
                    src="https://storage.googleapis.com/a1aa/image/VizMUAyOvxZnBVjxhKWwNToWP83tMMKguA3ra3A4AhINAl8E.jpg" 
                    alt="Profil Yayasan" 
                    className="w-full md:w-1/2 rounded-lg shadow-md object-cover max-h-80"
                  />
                  <div className="prose max-w-none text-gray-700 w-full md:w-1/2">
                    <p>
                      Yayasan Al Ikhlas adalah sebuah platform yang didirikan oleh sekelompok mahasiswa dengan tujuan untuk membantu masyarakat dalam berbagai aspek kehidupan. Platform donasi ini merupakan solusi digital untuk memudahkan masyarakat dalam berkontribusi bagi sesama.
                    </p>
                    <p>
                      Dengan berbagai program donasi yang terverifikasi, pengguna dapat menyalurkan donasi mereka ke berbagai inisiatif sosial, seperti bantuan untuk panti asuhan, korban bencana alam, sekolah yang membutuhkan, dan lain-lain.
                    </p>
                    <p>
                      Melalui platform ini, kami berkomitmen untuk menciptakan transparansi dalam penggalangan dana dan memberikan akses informasi yang komprehensif agar donasi dapat memberikan dampak nyata sesuai harapan masyarakat.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "visimisi" && (
              <motion.div
                key="visimisi"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Visi & Misi</h2>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-full md:w-1/3 flex justify-center">
                    <img src="/logo.png" alt="Visi Misi" className="w-48 h-auto object-contain" />
                  </div>
                  <div className="w-full md:w-2/3 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Visi</h3>
                      <p className="text-lg text-gray-700 p-6 bg-brand-50 rounded-xl border border-brand-100">
                        "Menjadi platform donasi digital terdepan yang berperan aktif dalam membangun solidaritas sosial, dengan mendorong transparansi dan kemudahan akses untuk memberikan dampak positif yang nyata bagi masyarakat."
                      </p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Misi</h3>
                      <ul className="space-y-4">
                        {[
                          "Menyediakan platform yang aman, transparan, dan mudah digunakan bagi para donatur.",
                          "Menyalurkan bantuan secara tepat sasaran kepada mereka yang benar-benar membutuhkan.",
                          "Membangun kemitraan dengan berbagai pihak untuk memperluas jangkauan program sosial.",
                          "Memberikan laporan real-time yang akuntabel terkait setiap dana yang disalurkan."
                        ].map((misi, index) => (
                          <li key={index} className="flex items-start gap-4">
                            <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold shrink-0 mt-0.5">
                              {index + 1}
                            </div>
                            <p className="text-gray-700">{misi}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "pengurus" && (
              <motion.div
                key="pengurus"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Section Header */}
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">Pengurus Yayasan</h2>
                  <p className="text-gray-500 max-w-lg mx-auto text-sm">
                    Orang-orang berdedikasi yang bekerja di balik layar untuk mewujudkan misi kebaikan Yayasan Al-Ikhlas.
                  </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                  {[
                    { nama: "Fikriansyah", posisi: "Ketua Yayasan / Pendiri", img: "/foto.jpg" },
                    { nama: "Aisyah Putri", posisi: "Sekretaris", img: "/foto.jpg" },
                    { nama: "Rizky Pratama", posisi: "Bendahara", img: "/foto.jpg" },
                    { nama: "Siti Nurhaliza", posisi: "Humas", img: "/foto.jpg" },
                    { nama: "Ahmad Fauzi", posisi: "Koordinator Lapangan", img: "/foto.jpg" }
                  ].map((pengurus, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                      className="group relative flex flex-col items-center text-center cursor-default"
                    >
                      {/* Glass Card */}
                      <div
                        className="relative w-full rounded-3xl p-5 pt-7 pb-5 transition-all duration-350 ease-out group-hover:-translate-y-1.5"
                        style={{
                          background: 'rgba(255,255,255,0.7)',
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255,255,255,0.6)',
                          boxShadow: '0 4px 24px rgba(37,99,235,0.06), 0 1.5px 6px rgba(0,0,0,0.04)',
                        }}
                      >
                        {/* Decorative blur orb behind avatar */}
                        <div
                          className="absolute left-1/2 -translate-x-1/2 top-4 w-28 h-28 rounded-full opacity-40 pointer-events-none transition-opacity duration-500 group-hover:opacity-70"
                          style={{
                            background: 'radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(37,99,235,0.15) 50%, transparent 70%)',
                            filter: 'blur(18px)',
                          }}
                        />

                        {/* Avatar Container with perfect concentric symmetry */}
                        <div
                          className="relative mx-auto mb-4 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center p-1 transition-all duration-350 ease-out"
                          style={{
                            background: 'linear-gradient(135deg, #2563EB, #38BDF8, #4F46E5, #38BDF8)',
                            backgroundSize: '300% 300%',
                            animation: 'gradientShift 4s ease infinite',
                            boxShadow: '0 0 15px rgba(37,99,235,0.3), 0 0 30px rgba(56,189,248,0.15)',
                          }}
                        >
                          {/* Inner white semi-transparent ring */}
                          <div
                            className="absolute inset-0 rounded-full"
                            style={{
                              border: '3px solid rgba(255,255,255,0.25)',
                              pointerEvents: 'none',
                            }}
                          />
                          {/* Avatar image */}
                          <div className="w-full h-full rounded-full overflow-hidden bg-slate-800">
                            <img
                              src={pengurus.img}
                              alt={pengurus.nama}
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  "https://ui-avatars.com/api/?name=" +
                                  encodeURIComponent(pengurus.nama) +
                                  "&background=1e293b&color=38bdf8&size=256&bold=true";
                              }}
                            />
                          </div>
                        </div>

                        {/* Name & Role */}
                        <h3 className="font-bold text-sm sm:text-base text-gray-900 leading-tight mb-0.5 tracking-tight">
                          {pengurus.nama}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium" style={{ color: '#38BDF8' }}>
                          {pengurus.posisi}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Keyframe animation for gradient border */}
                <style>{`
                  @keyframes gradientShift {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                  }
                `}</style>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
