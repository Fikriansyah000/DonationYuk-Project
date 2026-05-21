import Link from "next/link";
import { Heart, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Yayasan <span className="text-brand-400">Al-Ikhlas</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Membangun kepedulian sosial melalui kemudahan berdonasi untuk membantu panti asuhan, korban bencana, dan pendidikan bagi mereka yang membutuhkan.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Tautan Cepat</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-brand-400 transition-colors">Beranda</Link></li>
              <li><Link href="/tentang-kami" className="hover:text-brand-400 transition-colors">Tentang Kami</Link></li>
              <li><Link href="/laporan" className="hover:text-brand-400 transition-colors">Laporan Donasi</Link></li>
              <li><Link href="/berita" className="hover:text-brand-400 transition-colors">Berita Terkini</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Layanan</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/donasi" className="hover:text-brand-400 transition-colors">Donasi Uang</Link></li>
              <li><Link href="/donasi?type=barang" className="hover:text-brand-400 transition-colors">Donasi Barang</Link></li>
              <li><Link href="/hubungi-kami" className="hover:text-brand-400 transition-colors">Permohonan Bantuan</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Kontak</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <span>SCTV Tower – Senayan City<br/>Jl. Asia Afrika Lot. 19<br/>Jakarta 10270</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-500 shrink-0" />
                <span>+62857-9476-9876 (Ext: 3503)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-500 shrink-0" />
                <span>admin@alikhlas.co.id</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Yayasan Al-Ikhlas. Seluruh hak cipta dilindungi.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
            <Link href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
