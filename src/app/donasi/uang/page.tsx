"use client";

import { useState } from "react";
import { Wallet, ShieldCheck, Heart } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DonasiUang() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    amount: "50000",
    message: "",
    isAnonymous: false,
  });
  const [customAmount, setCustomAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const presetAmounts = ["50000", "100000", "250000", "500000", "1000000"];

  const handleAmountChange = (value: string) => {
    setFormData({ ...formData, amount: value });
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setCustomAmount(value);
    setFormData({ ...formData, amount: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // 1. Kirim data ke API untuk mendapatkan token Midtrans
      const response = await fetch("/api/donation/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (data.token) {
        // 2. Simpan data transaksi ke sessionStorage
        sessionStorage.setItem("pendingTransaction", JSON.stringify({
          orderId: data.orderId,
          token: data.token,
          donorName: formData.name,
          amount: parseInt(formData.amount),
        }));

        // 3. Redirect ke halaman pembayaran (tempat Snap.js akan dimuat)
        router.push("/donasi/pembayaran");
      } else {
        alert("Gagal mendapatkan token pembayaran: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan sistem.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-brand-600 py-16 px-4 text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
          <Wallet className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Formulir Donasi</h1>
        <p className="text-brand-100 max-w-2xl mx-auto">
          Terima kasih atas niat baik Anda. Setiap donasi akan sangat bermanfaat.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-md border border-gray-200 relative z-10 -mt-10">
          
          {/* Nominal Section */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm">1</span>
              Pilih Nominal Donasi
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              {presetAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => handleAmountChange(amt)}
                  className={`py-3 px-4 rounded-xl border font-bold transition-all ${
                    formData.amount === amt && customAmount === ""
                      ? "bg-brand-50 border-brand-500 text-brand-600 shadow-sm"
                      : "bg-white border-gray-200 text-gray-600 hover:border-brand-300"
                  }`}
                >
                  Rp {parseInt(amt).toLocaleString("id-ID")}
                </button>
              ))}
            </div>
            
            <div className="relative">
              <span className="absolute left-4 top-3.5 font-bold text-gray-500">Rp</span>
              <input
                type="text"
                placeholder="Nominal Lainnya"
                value={customAmount}
                onChange={handleCustomAmountChange}
                className={`w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow bg-white font-bold ${
                  customAmount !== "" ? "border-brand-500 text-brand-600" : "border-gray-200 text-gray-900"
                }`}
              />
            </div>
          </div>

          {/* Profile Section */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm">2</span>
              Lengkapi Data Diri
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Nama Lengkap Donatur</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="Masukkan nama Anda" />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Email</label>
                <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="contoh@email.com" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Alamat</label>
                <textarea rows={3} value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="Alamat Anda" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Pesan / Doa (Opsional)</label>
                <textarea rows={2} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-brand-500 outline-none" placeholder="Semoga menjadi amal jariyah..." />
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <input 
                  type="checkbox" 
                  id="anonymous" 
                  checked={formData.isAnonymous}
                  onChange={(e) => setFormData({...formData, isAnonymous: e.target.checked})}
                  className="w-5 h-5 rounded border-gray-300 text-brand-600 focus:ring-brand-500 cursor-pointer"
                />
                <label htmlFor="anonymous" className="cursor-pointer">
                  <span className="font-medium text-gray-800">Donasi sebagai Anonim</span>
                  <p className="text-xs text-gray-500 mt-0.5">Nama Anda tidak akan ditampilkan di laporan donasi publik</p>
                </label>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>Transaksi Aman & Terenkripsi</span>
            </div>
            
            <button 
              type="submit" 
              disabled={isLoading || !formData.amount}
              className="w-full md:w-auto px-8 py-4 bg-brand-600 hover:bg-accent-500 text-white rounded-md font-bold transition-all shadow-md hover:shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isLoading ? "Memproses..." : (
                <>
                  Lanjut ke Pembayaran
                  <Heart className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
