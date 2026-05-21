"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Kami", href: "/tentang-kami" },
  { name: "Berita", href: "/berita" },
  { name: "Laporan Donasi", href: "/laporan" },
  { name: "Hubungi Kami", href: "/hubungi-kami" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed w-full z-50 bg-white shadow-sm border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="shrink-0 flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="Logo Yayasan" className="w-10 h-10 object-contain" />
              <span className="font-extrabold text-2xl tracking-tight text-brand-600">
                Yayasan Al-Ikhlas
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative px-4 py-2 group"
                >
                  <span className={`relative z-10 text-sm font-bold transition-colors ${isActive ? "text-brand-600" : "text-gray-600 group-hover:text-brand-600"}`}>
                    {link.name}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-brand-50 rounded-lg z-0"
                      transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                    />
                  )}
                  {!isActive && (
                    <div className="absolute inset-0 bg-gray-50 rounded-lg z-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </Link>
              );
            })}
            
            <div className="pl-4 ml-4 border-l border-gray-200">
              <Link
                href="/donasi"
                className="relative overflow-hidden group px-6 py-2.5 rounded-full bg-brand-600 text-white font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span className="relative z-10">Donasi Sekarang</span>
                <motion.div
                  className="absolute inset-0 bg-accent-500 z-0"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ type: "tween", duration: 0.3 }}
                />
              </Link>
            </div>
          </div>

          <div className="flex md:hidden items-center gap-4">
            <Link
              href="/donasi"
              className="px-5 py-2 rounded-full bg-brand-600 hover:bg-accent-500 text-white text-sm font-bold shadow-sm transition-colors"
            >
              Donasi
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 hover:text-brand-500 focus:outline-none p-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                      isActive
                        ? "bg-brand-50 text-brand-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-brand-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
