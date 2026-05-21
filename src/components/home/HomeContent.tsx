"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, HeartHandshake, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react";
import HeroSlider from "./HeroSlider";

interface Donation {
  id: string;
  donatorName: string;
  amount: number | null;
  createdAt: Date;
  isAnonymous: boolean;
}

export default function HomeContent({ recentDonations, totalDonors }: { recentDonations: Donation[], totalDonors: number }) {
  const formatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });

  return (
    <div className="flex flex-col w-full">
      <HeroSlider />

      {/* Quick Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card p-8 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-brand-600">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Aman & Terpercaya</h3>
              <p className="text-gray-600">Penyaluran donasi dilakukan secara transparan dan 100% tepat sasaran tanpa potongan biaya admin.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card p-8 text-center flex flex-col items-center border-brand-500/30 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <HeartHandshake className="w-32 h-32 text-brand-500" />
              </div>
              <div className="w-16 h-16 bg-brand-500 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-brand-500/40 relative z-10">
                <HeartHandshake className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 relative z-10">Donasi Sekarang</h3>
              <p className="text-gray-600 mb-6 relative z-10">Pilih program yang ingin Anda bantu dan berikan kontribusi terbaik Anda hari ini.</p>
              <Link href="/donasi" className="px-6 py-2.5 bg-brand-600 text-white font-bold rounded-md hover:bg-accent-500 hover:scale-105 transition-all relative z-10">
                Mulai Berdonasi
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-card p-8 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-accent-500">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Berdampak Nyata</h3>
              <p className="text-gray-600">Mari bersama kita ciptakan lebih banyak senyuman dan harapan baru.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sekilas Tentang Kami */}
      <section className="py-20 bg-slate-50 border-t border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2 block">Tentang Kami</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Menebar Kebaikan, Mengukir Harapan</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Yayasan Al-Ikhlas adalah wadah bagi Anda yang ingin menyalurkan bantuan kepada mereka yang membutuhkan. Kami berkomitmen untuk menjadi jembatan kebaikan yang amanah, transparan, dan profesional.
              </p>
              <div className="flex gap-4">
                <Link href="/tentang-kami" className="px-6 py-3 bg-white border border-gray-200 text-gray-800 font-bold rounded-md hover:bg-gray-50 transition-colors">
                  Pelajari Lebih Lanjut
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-4/3 rounded-2xl overflow-hidden shadow-xl">
                <img src="/slide1.jpeg" alt="Tentang Kami" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900">{totalDonors}+</h4>
                    <p className="text-sm text-gray-500 font-medium">Donatur Tergabung</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sekilas Laporan */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2 block">Transparansi</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Laporan Donasi Masuk</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Sebagian dari kebaikan yang telah disalurkan melalui Yayasan Al-Ikhlas baru-baru ini.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 rounded-2xl p-8 text-white flex flex-col justify-center"
            >
              <TrendingUp className="w-12 h-12 text-brand-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Setiap Donasi Tercatat Secara Real-time</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Kami memastikan setiap donasi yang Anda berikan tercatat dan dapat dilihat oleh publik. Ini adalah bentuk komitmen kami terhadap transparansi dana umat.
              </p>
              <Link href="/laporan" className="inline-flex items-center gap-2 text-brand-400 font-bold hover:text-white transition-colors">
                Lihat Laporan Lengkap <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <h4 className="font-bold text-gray-800">Donasi Terbaru</h4>
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
              </div>
              <div className="divide-y divide-gray-100">
                {recentDonations.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">Belum ada donasi</div>
                ) : (
                  recentDonations.map((d, i) => (
                    <motion.div 
                      key={d.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
                    >
                      <div>
                        <p className="font-bold text-gray-900">
                          {d.isAnonymous ? "Hamba Allah" : (() => {
                            const words = d.donatorName.trim().split(/\s+/);
                            if (words.length <= 1) return d.donatorName;
                            return words.map((w, i) => {
                              if (i === 0) return w;
                              if (w.length <= 2) return w[0] + "*";
                              return w[0] + "*".repeat(w.length - 2) + w[w.length - 1];
                            }).join(" ");
                          })()}
                        </p>
                        <p className="text-xs text-gray-500">{new Date(d.createdAt).toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-brand-600">{d.amount ? formatter.format(d.amount) : "Barang"}</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
