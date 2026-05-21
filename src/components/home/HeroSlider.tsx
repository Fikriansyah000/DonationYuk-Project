"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/slide1.jpeg",
    title: "Yayasan Al-Ikhlas",
    subtitle: "YUK DONASI!",
    description: "Donasi Anda akan diberikan sepenuhnya kepada penerima tanpa potongan biaya apapun. Setiap sen yang Anda sumbangkan membawa harapan. Jadilah bagian dari perubahan, bantu mereka bangkit.",
    cta: "Selanjutnya",
    link: "/tentang-kami"
  },
  {
    id: 2,
    image: "/slide2.jpeg",
    title: "Bersama Kita Bisa Membantu Lebih Banyak",
    subtitle: "Ulurkan Tangan, Sebarkan Kasih",
    description: "Karena dengan membantu sesama, kita memperkuat tali persaudaraan.\nBSI 037-601-001220-30-7  •  MANDIRI 122-00-5578-2000",
    cta: "Pelajari Lebih Lanjut",
    link: "/berita"
  },
  {
    id: 3,
    image: "/slide3.png",
    title: "Donasi Anda Dapat Disalurkan Melalui",
    subtitle: "Mudah dan Cepat",
    description: "Gunakan OVO, DANA, LINKAJA, QRIS atau transfer ke rekening Yayasan Al-Ikhlas.\nBCA 500-557-2000  •  BCA 162-633-8888",
    cta: "Saya Ingin Berdonasi",
    link: "/donasi"
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden bg-slate-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Background Image with Ken Burns zoom */}
          <motion.div
            initial={{ scale: 1.0 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 8, ease: "linear" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
          />
          {/* Stronger overlay for text readability */}
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-black/20" />

          {/* Content */}
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="max-w-2xl">
              {/* Subtitle badge */}
              <motion.span
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-md text-white font-extrabold text-sm tracking-widest uppercase mb-5 border border-white/20 shadow-lg"
              >
                {slides[currentSlide].subtitle}
              </motion.span>

              {/* Title with zoom-in animation */}
              <motion.h1
                initial={{ opacity: 0, y: 20, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
                className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg"
                style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
              >
                {slides[currentSlide].title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-lg md:text-xl text-white/85 mb-8 whitespace-pre-line leading-relaxed font-medium"
                style={{ textShadow: "0 1px 8px rgba(0,0,0,0.4)" }}
              >
                {slides[currentSlide].description}
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.5 }}
              >
                <Link
                  href={slides[currentSlide].link}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-brand-700 hover:bg-accent-500 hover:text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
                >
                  {slides[currentSlide].cta}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-10 right-10 flex gap-3 z-10">
        <button 
          onClick={prevSlide}
          className="p-3 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md text-white transition-all hover:scale-110 border border-white/10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="p-3 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md text-white transition-all hover:scale-110 border border-white/10"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              index === currentSlide ? "w-10 bg-white" : "w-2.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
