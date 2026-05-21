import Link from "next/link";
import { Wallet, Package, QrCode } from "lucide-react";

export default function DonasiHub() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <div className="bg-brand-600 py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Donasi Sekarang</h1>
        <p className="text-brand-100 max-w-2xl mx-auto">
          Pilih jenis donasi yang ingin Anda berikan. Setiap kebaikan Anda sangat berarti.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <Link href="/donasi/uang" className="group">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 text-center shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-brand-500/50 transition-all duration-300 transform group-hover:-translate-y-2 h-full flex flex-col items-center">
              <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/30 text-blue-500 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <Wallet className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Donasi Uang</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8">
                Bantu kami dengan memberikan sumbangan dana untuk mendukung berbagai program sosial Yayasan Al-Ikhlas.
              </p>
              <div className="mt-auto px-6 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-medium group-hover:bg-blue-500 group-hover:text-white transition-colors w-full">
                Pilih
              </div>
            </div>
          </Link>

          <Link href="/donasi/barang" className="group">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 text-center shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-brand-500/50 transition-all duration-300 transform group-hover:-translate-y-2 h-full flex flex-col items-center">
              <div className="w-20 h-20 bg-amber-50 dark:bg-amber-900/30 text-amber-500 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <Package className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Donasi Barang</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8">
                Sumbangkan barang layak pakai (pakaian, buku, logistik) yang bermanfaat bagi mereka yang membutuhkan.
              </p>
              <div className="mt-auto px-6 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-medium group-hover:bg-amber-500 group-hover:text-white transition-colors w-full">
                Pilih
              </div>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}
