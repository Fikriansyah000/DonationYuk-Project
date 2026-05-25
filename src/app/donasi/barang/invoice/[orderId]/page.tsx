import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { 
  Package, 
  MapPin, 
  Truck, 
  Clock, 
  CheckCircle2, 
  Calendar,
  MessageCircle,
  HelpCircle
} from "lucide-react";

export const dynamic = "force-dynamic";

function maskName(name: string, isAnonymous: boolean): string {
  if (isAnonymous) return "Hamba Allah";
  
  const words = name.trim().split(/\s+/);
  if (words.length <= 1) return name;

  return words.map((word, i) => {
    if (i === 0) return word;
    if (word.length <= 2) return word[0] + "*";
    return word[0] + "*".repeat(word.length - 2) + word[word.length - 1];
  }).join(" ");
}

export default async function BarangInvoicePage({ params }: { params: { orderId: string } }) {
  // Tunggu params untuk Next.js 15
  const orderId = (await params).orderId;

  const donation = await prisma.donation.findUnique({
    where: { orderId },
  });

  if (!donation || donation.donationType !== "BARANG") {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md border border-slate-200">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Pelacakan Tidak Ditemukan</h1>
          <p className="text-slate-600 mb-8 text-sm">
            Maaf, kami tidak dapat menemukan riwayat donasi barang dengan Order ID tersebut.
          </p>
          <Link href="/donasi/barang" className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold transition-all shadow-md inline-block">
            Kembali ke Formulir
          </Link>
        </div>
      </div>
    );
  }

  const isSuccess = donation.status === "SUCCESS";
  const isPending = donation.status === "PENDING";
  const isSelfDelivery = donation.deliveryMethod === "KIRIM_MANDIRI";

  const dateStr = new Date(donation.createdAt).toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-white to-amber-50/30 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
          
          {/* ───── Islamic Geometric Header ───── */}
          <div className="relative overflow-hidden">
            {/* Background gradient */}
            <div className={`px-8 pt-10 pb-12 text-center relative z-10 ${
              isSuccess ? "bg-linear-to-br from-emerald-600 via-emerald-700 to-emerald-800" 
              : "bg-linear-to-br from-amber-500 via-amber-600 to-amber-700" 
            }`}>
              {/* Geometric mashrabiya pattern overlay */}
              <div className="absolute inset-0 opacity-[0.07]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
              
              {/* Crescent Moon Icon */}
              <div className="mb-4 flex justify-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-md border border-white/25 shadow-inner">
                  {isSuccess ? (
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  ) : (
                    <svg className="w-10 h-10 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  )}
                </div>
              </div>

              <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">
                {isSuccess ? "Jazākallāhu Khairan!" : "Menunggu Penerimaan"}
              </h1>
              <p className="text-white/85 text-sm max-w-md mx-auto leading-relaxed">
                {isSuccess 
                  ? "Terima kasih banyak atas kebaikan Anda. Barang donasi Anda telah kami terima dengan selamat dan amanah." 
                  : isSelfDelivery 
                  ? "Registrasi sukses! Silakan kirimkan barang Anda menuju alamat Yayasan Al-Ikhlas."
                  : "Registrasi sukses! Mohon persiapkan barang Anda dan tunggu kurir kami menghubungi Anda."}
              </p>

              {/* Small crescent decorations */}
              <div className="absolute top-4 right-6 text-white/10">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              </div>
              <div className="absolute bottom-4 left-6 text-white/10">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              </div>
            </div>

            {/* Decorative border — mashrabiya line */}
            <div className="h-2 bg-linear-to-r from-emerald-200 via-amber-300 to-emerald-200" />
          </div>

          {/* ───── Body ───── */}
          <div className="p-8">
            
            {/* ───── TIMELINE STATUS JALUR KERJA ───── */}
            <div className="mb-8">
              <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-widest text-center mb-5">Status Perjalanan Donasi</h3>
              
              <div className="relative flex items-center justify-between max-w-xs mx-auto">
                {/* Horizontal progress line background */}
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-200 z-0" />
                <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-emerald-500 z-0 transition-all duration-500`} style={{
                  width: isSuccess ? "100%" : "0%"
                }} />

                {/* Step 1: Registrasi */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white font-bold text-xs shadow-md">
                    1
                  </div>
                  <span className="text-[10px] font-bold text-slate-800 mt-2 bg-white px-2 py-0.5 rounded-full border border-slate-100 shadow-xs">Registrasi</span>
                </div>

                {/* Step 2: Pengiriman / Proses */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-md ${
                    isSuccess ? "bg-emerald-500 text-white" : "bg-amber-500 text-white animate-pulse"
                  }`}>
                    2
                  </div>
                  <span className="text-[10px] font-bold text-slate-800 mt-2 bg-white px-2 py-0.5 rounded-full border border-slate-100 shadow-xs">
                    {isSelfDelivery ? "Kirim Barang" : "Jemput Barang"}
                  </span>
                </div>

                {/* Step 3: Diterima */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-md ${
                    isSuccess ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-500"
                  }`}>
                    3
                  </div>
                  <span className="text-[10px] font-bold text-slate-800 mt-2 bg-white px-2 py-0.5 rounded-full border border-slate-100 shadow-xs">Diterima</span>
                </div>
              </div>
            </div>

            {/* ───── CONDITIONAL INSTRUCTIONS BASED ON STATUS & DELIVERY ───── */}
            {isPending && (
              <div className="mb-8">
                {isSelfDelivery ? (
                  <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-3">
                    <div className="flex items-center gap-2">
                      <Truck className="w-5 h-5 text-amber-700" />
                      <h3 className="font-extrabold text-amber-900 text-sm">Instruksi Pengiriman Mandiri</h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Silakan kirimkan barang Anda secara mandiri menggunakan ekspedisi terpercaya (JNE, J&T, Sicepat, GrabExpress, GoSend, dll) menuju alamat tujuan di bawah ini. 
                    </p>
                    <div className="bg-white p-3.5 rounded-lg border border-amber-100 text-xs font-semibold text-slate-800 space-y-1">
                      <p className="font-extrabold text-emerald-800">Kantor Penerimaan Barang Yayasan Al-Ikhlas</p>
                      <p>Penerima: Bapak Ahmad (Logistik Al-Ikhlas)</p>
                      <p>SCTV Tower – Senayan City, Jl. Asia Afrika Lot. 19</p>
                      <p>Jakarta 10270 (Ext: 3503)</p>
                      <p>Telepon: +62857-9476-9876</p>
                    </div>
                    <div className="p-2.5 bg-white/60 rounded-lg text-[10px] text-amber-800 leading-relaxed font-medium">
                      ⚠️ **PENTING:** Tuliskan nomor Order ID **{donation.orderId}** pada bagian luar paket barang untuk memudahkan tim memverifikasi paket Anda ketika tiba.
                    </div>
                  </div>
                ) : (
                  <div className="p-5 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-3">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-emerald-700 animate-bounce" />
                      <h3 className="font-extrabold text-emerald-900 text-sm">Menunggu Jadwal Penjemputan</h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Tim kurir armada Yayasan Al-Ikhlas akan segera menjadwalkan penjemputan barang donasi ke lokasi Anda.
                    </p>
                    <div className="bg-white p-3.5 rounded-lg border border-emerald-100 text-xs text-slate-800 space-y-1">
                      <p className="font-extrabold text-emerald-800">Alamat Penjemputan:</p>
                      <p className="font-medium">{donation.address}</p>
                      <p className="font-medium text-slate-500 mt-1">Kontak Donatur: {donation.donatorPhone}</p>
                    </div>
                    <p className="text-[11px] text-emerald-800 font-semibold leading-relaxed">
                      👉 Admin kami akan segera menghubungi nomor WhatsApp Anda untuk konfirmasi hari dan jam penjemputan. Pastikan nomor HP Anda tetap aktif.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Detail Transaksi */}
            <div className="flex items-center gap-3 mb-6 mt-8">
              <div className="h-px flex-1 bg-linear-to-r from-transparent via-emerald-200 to-transparent" />
              <h2 className="text-sm font-bold text-emerald-700 uppercase tracking-widest">Detail Donasi Barang</h2>
              <div className="h-px flex-1 bg-linear-to-r from-transparent via-emerald-200 to-transparent" />
            </div>
            
            <div className="space-y-0 mb-8">
              {/* Rows */}
              <div className="flex justify-between py-4 border-b border-dashed border-emerald-100">
                <span className="text-sm text-gray-500 font-medium">Order ID</span>
                <span className="text-sm text-gray-900 font-bold font-mono">{donation.orderId}</span>
              </div>
              <div className="flex justify-between py-4 border-b border-dashed border-emerald-100">
                <span className="text-sm text-gray-500 font-medium">Nama Donatur</span>
                <span className="text-sm text-gray-900 font-bold">
                  {donation.isAnonymous ? "Hamba Allah (Anonim)" : donation.donatorName}
                </span>
              </div>
              <div className="flex justify-between py-4 border-b border-dashed border-emerald-100">
                <span className="text-sm text-gray-500 font-medium">No. Telepon</span>
                <span className="text-sm text-gray-900 font-bold">{donation.donatorPhone || "—"}</span>
              </div>
              <div className="flex justify-between py-4 border-b border-dashed border-emerald-100">
                <span className="text-sm text-gray-500 font-medium">Tanggal Inisiasi</span>
                <span className="text-sm text-gray-900 font-bold">{dateStr}</span>
              </div>
              <div className="flex justify-between py-4 border-b border-dashed border-emerald-100">
                <span className="text-sm text-gray-500 font-medium">Metode Penyerahan</span>
                <span className="text-sm text-gray-900 font-bold">
                  {donation.deliveryMethod === "KIRIM_MANDIRI" ? "🚗 Kirim Mandiri" : "🚚 Dijemput Yayasan"}
                </span>
              </div>

              {/* Item Details Highlighted */}
              <div className="flex justify-between items-center py-5 mt-2 px-5 bg-linear-to-r from-emerald-50 to-amber-50/50 rounded-xl border border-emerald-100">
                <span className="text-base font-extrabold text-emerald-800">Detail Barang</span>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-emerald-700 block">
                    {donation.itemName}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 block">
                    Jumlah: <strong className="text-slate-800">{donation.itemQuantity} Paket/Dus</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Donor message */}
            {donation.message && (
              <div className="mb-8 p-5 bg-amber-50/60 rounded-xl border border-amber-100">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">Pesan/Harapan Donatur</span>
                </div>
                <p className="text-gray-700 italic text-sm leading-relaxed">&ldquo;{donation.message}&rdquo;</p>
              </div>
            )}

            {/* ───── Doa Pengurus Yayasan (SUCCESS state) ───── */}
            {isSuccess && (
              <div className="mb-8 relative overflow-hidden">
                <div className="p-6 bg-linear-to-br from-emerald-50 via-white to-amber-50/40 rounded-xl border border-emerald-100">
                  <div className="absolute top-2 right-3 text-emerald-200/60">
                    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                  </div>

                  <div className="text-center mb-3">
                    <p className="text-emerald-700 font-bold text-lg mb-1">بسم الله الرحمن الرحيم</p>
                    <div className="h-px w-16 bg-linear-to-r from-transparent via-emerald-300 to-transparent mx-auto" />
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed text-center italic mb-4">
                    &ldquo;Semoga Allah SWT melimpahkan berkah yang melimpah atas barang donasi yang telah Anda berikan, menjadikannya penolak bala, pembersih jiwa, dan penggugur dosa bagi Anda sekeluarga. Kami berkomitmen untuk menyalurkan barang fisik ini dengan penuh amanah kepada yang paling berhak. Jazākumullāhu Khairan Kathīrā.&rdquo;
                  </p>
                  <div className="text-center">
                    <p className="text-sm font-bold text-emerald-800">Pengurus Yayasan Al-Ikhlas</p>
                    <p className="text-xs text-gray-500">Hatur nuhun, mugia Allah SWT ngaberkahan sadayana</p>
                  </div>
                </div>
              </div>
            )}

            {/* ───── Footer mashrabiya border ───── */}
            <div className="h-1 bg-linear-to-r from-emerald-200 via-amber-300 to-emerald-200 rounded-full mb-6" />

            <div className="flex gap-4">
              <Link 
                href="/laporan" 
                className="w-full text-center px-6 py-3.5 bg-emerald-700 text-white rounded-xl font-bold hover:bg-emerald-800 transition-colors shadow-md text-sm"
              >
                Lihat Laporan Donasi
              </Link>
              <Link 
                href="/" 
                className="w-full text-center px-6 py-3.5 bg-white border-2 border-emerald-200 text-emerald-700 rounded-xl font-bold hover:bg-emerald-50 transition-colors text-sm"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>

        {/* Watermark */}
        <p className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Yayasan Al-Ikhlas • Lacak #{donation.orderId}
        </p>
      </div>
    </div>
  );
}
