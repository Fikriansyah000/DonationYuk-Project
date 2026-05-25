"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Package, 
  Truck, 
  MapPin, 
  Send, 
  AlertCircle, 
  Info, 
  CheckCircle, 
  ShieldCheck,
  Calendar,
  MessageCircle,
  EyeOff
} from "lucide-react";

export default function DonasiBarang() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    itemName: "",
    itemQuantity: "1",
    deliveryMethod: "KIRIM_MANDIRI",
    message: "",
    isAnonymous: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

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
        router.push(`/donasi/barang/invoice/${data.orderId}`);
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-white to-amber-50/20 pb-20">
      {/* Decorative mashrabiya header pattern */}
      <div className="bg-linear-to-br from-emerald-700 via-emerald-800 to-emerald-900 py-20 px-4 text-center relative overflow-hidden">
        {/* Mashrabiya grid overlay */}
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20 shadow-inner">
          <Package className="w-10 h-10 text-amber-300" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          Donasi Barang Fisik
        </h1>
        <p className="text-emerald-100 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-light">
          Sumbangkan barang layak pakai yang bermanfaat. Setiap kontribusi Anda sangat berharga bagi kenyamanan dan kebahagiaan mereka yang membutuhkan.
        </p>

        {/* Crescent decorations */}
        <div className="absolute top-8 right-12 text-white/5 hidden md:block">
          <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-8">
        <form 
          onSubmit={handleSubmit} 
          className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/40 border border-emerald-100/50 relative z-10 -mt-12 space-y-10"
        >
          {status === "error" && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3 text-sm animate-shake">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>Terjadi kesalahan saat memproses formulir. Silakan coba beberapa saat lagi.</span>
            </div>
          )}

          {/* SECTION 1: Data Diri Donatur */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-dashed border-emerald-100 pb-3">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-sm font-bold shadow-xs">
                1
              </span>
              <h2 className="text-xl font-bold text-slate-800">
                Informasi Kontak Donatur
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 block">Nama Lengkap</label>
                <input 
                  required 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none text-slate-900 text-sm font-medium" 
                  placeholder="Masukkan nama lengkap Anda" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 block">Email Aktif</label>
                <input 
                  required 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none text-slate-900 text-sm font-medium" 
                  placeholder="contoh@email.com" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 block">No. HP / WhatsApp</label>
                <input 
                  required 
                  type="tel" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none text-slate-900 text-sm font-medium" 
                  placeholder="08xxxxxxxxxx" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 block">Alamat Pengirim</label>
                <input 
                  required 
                  type="text" 
                  value={formData.address} 
                  onChange={(e) => setFormData({...formData, address: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none text-slate-900 text-sm font-medium" 
                  placeholder="Masukkan alamat lengkap penyerahan/penjemputan" 
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: Detail Barang */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-dashed border-emerald-100 pb-3">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-sm font-bold shadow-xs">
                2
              </span>
              <h2 className="text-xl font-bold text-slate-800">
                Spesifikasi & Kategori Barang
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 block">Nama / Deskripsi Barang</label>
                <input 
                  required 
                  type="text" 
                  value={formData.itemName} 
                  onChange={(e) => setFormData({...formData, itemName: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none text-slate-900 text-sm font-medium" 
                  placeholder="Contoh: Pakaian Layak Pakai Anak, Buku Pelajaran Sekolah, Beras" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 block">Jumlah Paket / Dus</label>
                <div className="relative">
                  <input 
                    required 
                    type="number" 
                    min="1" 
                    value={formData.itemQuantity} 
                    onChange={(e) => setFormData({...formData, itemQuantity: e.target.value})} 
                    className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none text-slate-900 text-sm font-bold" 
                  />
                  <span className="absolute right-4 top-3.5 text-xs font-bold text-slate-400">Dus/Pkt</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 block">Pesan / Doa Dari Anda (Opsional)</label>
              <textarea 
                rows={3} 
                value={formData.message} 
                onChange={(e) => setFormData({...formData, message: e.target.value})} 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none text-slate-900 text-sm font-medium" 
                placeholder="Tuliskan doa atau harapan untuk penerima donasi atau yayasan..." 
              />
            </div>

            {/* Anonim Switch */}
            <div className="flex items-center gap-3.5 p-4 bg-slate-50/70 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors">
              <div className="relative flex items-center justify-center">
                <input 
                  type="checkbox" 
                  id="anonymous" 
                  checked={formData.isAnonymous}
                  onChange={(e) => setFormData({...formData, isAnonymous: e.target.checked})}
                  className="w-5 h-5 rounded-md border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
              </div>
              <label htmlFor="anonymous" className="cursor-pointer select-none">
                <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                  <EyeOff className="w-4 h-4 text-slate-400" />
                  Sembunyikan Identitas Saya (Anonim)
                </span>
                <p className="text-xs text-slate-500 mt-0.5">Nama Anda akan tercatat sebagai &quot;Hamba Allah&quot; pada laporan donasi publik.</p>
              </label>
            </div>
          </div>

          {/* SECTION 3: Metode Penyerahan */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-dashed border-emerald-100 pb-3">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-sm font-bold shadow-xs">
                3
              </span>
              <h2 className="text-xl font-bold text-slate-800">
                Pilih Metode Penyerahan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({...formData, deliveryMethod: "KIRIM_MANDIRI"})}
                className={`p-6 rounded-2xl border text-left transition-all duration-200 flex items-start gap-4 ${
                  formData.deliveryMethod === "KIRIM_MANDIRI"
                    ? "bg-linear-to-br from-emerald-50 to-emerald-50/10 border-emerald-500 ring-2 ring-emerald-500/20"
                    : "bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                }`}
              >
                <div className={`p-3 rounded-xl ${formData.deliveryMethod === "KIRIM_MANDIRI" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"} shrink-0`}>
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Kirim Mandiri</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Donatur mengantarkan barang sendiri atau menggunakan ekspedisi (Gojek, Grab, J&T, dll) ke alamat Yayasan.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFormData({...formData, deliveryMethod: "JEMPUT_YAYASAN"})}
                className={`p-6 rounded-2xl border text-left transition-all duration-200 flex items-start gap-4 ${
                  formData.deliveryMethod === "JEMPUT_YAYASAN"
                    ? "bg-linear-to-br from-emerald-50 to-emerald-50/10 border-emerald-500 ring-2 ring-emerald-500/20"
                    : "bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                }`}
              >
                <div className={`p-3 rounded-xl ${formData.deliveryMethod === "JEMPUT_YAYASAN" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"} shrink-0`}>
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Dijemput Yayasan</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Tim armada kurir Yayasan Al-Ikhlas yang akan langsung mendatangi alamat Anda untuk mengambil paket barang.
                  </p>
                </div>
              </button>
            </div>

            {/* CONDITIONAL DELIVERY METHOD PANEL */}
            <div className="mt-4 transition-all duration-300">
              {formData.deliveryMethod === "KIRIM_MANDIRI" ? (
                <div className="p-5 bg-linear-to-br from-amber-50 to-amber-50/10 rounded-2xl border border-amber-200 flex items-start gap-4">
                  <div className="p-2.5 bg-amber-100 rounded-lg text-amber-700 shrink-0 mt-0.5">
                    <Info className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-amber-900 text-sm">Informasi Alamat Pengiriman</h4>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      Silakan kirimkan barang Anda ke alamat kantor operasional yayasan berikut:
                    </p>
                    <div className="bg-white/80 p-3 rounded-xl border border-amber-100/50 text-xs font-semibold text-slate-800">
                      <p className="font-extrabold text-emerald-800 mb-0.5">Kantor Yayasan Al-Ikhlas</p>
                      <p>SCTV Tower – Senayan City, Jl. Asia Afrika Lot. 19</p>
                      <p>Jakarta 10270 (Ext: 3503)</p>
                      <p className="text-slate-500 mt-1 font-normal italic">Jam Penerimaan: Setiap Hari (08:00 - 17:00 WIB)</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 bg-linear-to-br from-emerald-50/60 to-emerald-50/10 rounded-2xl border border-emerald-100 flex items-start gap-4">
                  <div className="p-2.5 bg-emerald-100 rounded-lg text-emerald-700 shrink-0 mt-0.5">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-emerald-900 text-sm">Penjadwalan Via WhatsApp</h4>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      Anda tidak perlu memilih tanggal sekarang. Setelah formulir ini dikirimkan, **tim logistik kami akan langsung menghubungi Anda melalui WhatsApp** untuk mengatur dan mengonfirmasi waktu penjemputan barang.
                    </p>
                    <p className="text-[10px] text-emerald-600 font-semibold mt-1">
                      *Pastikan nomor handphone yang Anda masukkan di atas adalah nomor WhatsApp aktif.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* SECTION 4: Submit Button & Security Info */}
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Amanah, Transparan, & Terpercaya</span>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full md:w-auto px-10 py-4 bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-300 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer"
            >
              {status === "loading" ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <span>Kirim Donasi Barang</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
