"use client";

import { useState } from "react";
import { Package, Truck, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function DonasiBarang() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    itemName: "",
    itemQuantity: "1",
    deliveryMethod: "KIRIM_MANDIRI",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/donation/checkout-barang", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center max-w-md shadow-xl border border-slate-200 dark:border-slate-800">
          <CheckCircle2 className="w-20 h-20 text-emerald-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Donasi Barang Tercatat!</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Terima kasih atas kebaikan Anda. Tim kami akan segera menghubungi Anda terkait pengiriman barang.
          </p>
          <a href="/donasi" className="px-8 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-full font-semibold transition-all inline-block">
            Kembali
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <div className="bg-brand-600 py-16 px-4 text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
          <Package className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Donasi Barang</h1>
        <p className="text-brand-100 max-w-2xl mx-auto">
          Sumbangkan barang layak pakai yang bermanfaat bagi mereka yang membutuhkan.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-800 relative z-10 -mt-10 space-y-8">
          
          {status === "error" && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              Terjadi kesalahan. Silakan coba lagi.
            </div>
          )}

          {/* Data Donatur */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm font-bold">1</span>
              Data Donatur
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nama Lengkap</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="Nama Anda" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="contoh@email.com" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">No. HP</label>
                <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="08xxxxxxxxxx" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Alamat Pengirim</label>
                <input required type="text" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="Alamat lengkap Anda" />
              </div>
            </div>
          </div>

          {/* Detail Barang */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm font-bold">2</span>
              Detail Barang
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nama / Deskripsi Barang</label>
                <input required type="text" value={formData.itemName} onChange={(e) => setFormData({...formData, itemName: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="Contoh: Pakaian Layak Pakai, Buku Pelajaran" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Jumlah (Paket/Kardus)</label>
                <input required type="number" min="1" value={formData.itemQuantity} onChange={(e) => setFormData({...formData, itemQuantity: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
            </div>
          </div>

          {/* Metode Pengiriman */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm font-bold">3</span>
              Metode Penyerahan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({...formData, deliveryMethod: "KIRIM_MANDIRI"})}
                className={`p-6 rounded-2xl border text-left transition-all flex items-start gap-4 ${
                  formData.deliveryMethod === "KIRIM_MANDIRI"
                    ? "bg-brand-50 border-brand-500 dark:bg-brand-900/30 dark:border-brand-400"
                    : "bg-white border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700"
                }`}
              >
                <Truck className={`w-8 h-8 shrink-0 mt-1 ${formData.deliveryMethod === "KIRIM_MANDIRI" ? "text-brand-600" : "text-slate-400"}`} />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">Kirim Mandiri</h3>
                  <p className="text-sm text-slate-500 mt-1">Saya akan mengirimkan barang ke kantor yayasan.</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, deliveryMethod: "JEMPUT_YAYASAN"})}
                className={`p-6 rounded-2xl border text-left transition-all flex items-start gap-4 ${
                  formData.deliveryMethod === "JEMPUT_YAYASAN"
                    ? "bg-brand-50 border-brand-500 dark:bg-brand-900/30 dark:border-brand-400"
                    : "bg-white border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700"
                }`}
              >
                <MapPin className={`w-8 h-8 shrink-0 mt-1 ${formData.deliveryMethod === "JEMPUT_YAYASAN" ? "text-brand-600" : "text-slate-400"}`} />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">Dijemput Yayasan</h3>
                  <p className="text-sm text-slate-500 mt-1">Tim yayasan akan menjemput barang di alamat saya.</p>
                </div>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {status === "loading" ? "Mengirim..." : (
              <>
                Kirim Donasi Barang
                <Send className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
