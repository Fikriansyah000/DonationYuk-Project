"use client";

import { useState } from "react";
import { submitAidRequest } from "../actions";
import { MapPin, Phone, Mail, Send, AlertCircle, CheckCircle2 } from "lucide-react";

export default function HubungiKami() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(formData: FormData) {
    setStatus("loading");
    const result = await submitAidRequest(formData);
    
    if (result.success) {
      setStatus("success");
      // Reset form handled by HTML native reset if we were using a ref, 
      // but for simplicity we show a success message replacing the form
    } else {
      setStatus("error");
      setErrorMessage(result.error || "Gagal mengirim formulir.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <div className="bg-brand-600 py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Hubungi Kami</h1>
        <p className="text-brand-100 max-w-2xl mx-auto">
          Silakan mengisi formulir permohonan bantuan ini kepada pengurus Yayasan Al-Ikhlas.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Contact Info */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Kontak Kami</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Email</p>
                    <p className="text-slate-900 dark:text-white font-semibold">admin@alikhlas.co.id</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Telepon</p>
                    <p className="text-slate-900 dark:text-white font-semibold">+62857-9476-9876</p>
                    <p className="text-sm text-slate-500">Ext: 3503 / 3505</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Alamat</p>
                    <p className="text-slate-900 dark:text-white font-semibold">SCTV Tower – Senayan City</p>
                    <p className="text-sm text-slate-500">Jl. Asia Afrika Lot. 19<br/>Jakarta 10270</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Registrasi Permohonan Bantuan</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 text-sm">
                Agar kami dapat menghubungi kembali, tuliskan Alamat Lengkap dan Email yang masih berlaku di dalam kolom pesan. Jangan lampirkan dokumen apapun dalam form ini.
              </p>

              {status === "success" ? (
                <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-8 text-center">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-2">Permohonan Berhasil Dikirim!</h3>
                  <p className="text-emerald-600 dark:text-emerald-300">Tim kami akan segera memproses permohonan Anda dan menghubungi Anda melalui kontak yang diberikan.</p>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="mt-6 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-medium transition-colors"
                  >
                    Kirim Permohonan Lain
                  </button>
                </div>
              ) : (
                <form action={handleSubmit} className="space-y-6">
                  {status === "error" && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Nama Lengkap</label>
                      <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow" placeholder="Masukkan nama Anda" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Aktif</label>
                      <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow" placeholder="contoh@email.com" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="date" className="text-sm font-medium text-slate-700 dark:text-slate-300">Tanggal Kejadian / Permohonan</label>
                      <input type="date" id="date" name="date" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-slate-700 dark:text-slate-300">No. HP / WhatsApp</label>
                      <input type="tel" id="phone" name="phone" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow" placeholder="08xxxxxxxxxx" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="city" className="text-sm font-medium text-slate-700 dark:text-slate-300">Kota Domisili</label>
                    <select id="city" name="city" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow">
                      <option value="">Pilih Kota</option>
                      <option value="Subang">Subang</option>
                      <option value="Purwakarta">Purwakarta</option>
                      <option value="Karawang">Karawang</option>
                      <option value="Lainnya">Lainnya...</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Pesan & Alamat Lengkap</label>
                    <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow" placeholder="Ceritakan detail permohonan dan sertakan alamat lengkap Anda..." />
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === "loading"}
                    className="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {status === "loading" ? (
                      <span className="animate-pulse">Mengirim...</span>
                    ) : (
                      <>
                        Kirim Permohonan
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
