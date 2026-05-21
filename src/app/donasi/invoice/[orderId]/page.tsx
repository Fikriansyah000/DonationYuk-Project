import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Midtrans from "midtrans-client";

// Konfigurasi Midtrans Client
const coreApi = new Midtrans.CoreApi({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-XYgkjHAq8yV7CHmKWh6PIKc1",
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "SB-Mid-client-sLi-xaWwMjo_7yGf",
});

export default async function InvoicePage({ params }: { params: { orderId: string } }) {
  // Tunggu params untuk Next.js 15
  const orderId = (await params).orderId;
  
  // 1. Ambil data dari database
  let donation = await prisma.donation.findUnique({
    where: { orderId },
  });

  if (!donation) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.27 16.5C2.5 17.333 3.462 19 5.002 19z" /></svg>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Invoice Tidak Ditemukan</h1>
          <p className="text-slate-600 mb-6">Maaf, kami tidak dapat menemukan transaksi tersebut.</p>
          <Link href="/" className="px-6 py-2.5 bg-brand-600 text-white rounded-md font-bold hover:bg-brand-700">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  // 2. Jika status masih PENDING, coba sinkronisasi dengan Midtrans API
  if (donation.status === "PENDING" && donation.donationType === "UANG") {
    try {
      const statusResponse = await coreApi.transaction.status(orderId);
      const transactionStatus = statusResponse.transaction_status;
      const fraudStatus = statusResponse.fraud_status;

      let newStatus = donation.status;
      if (transactionStatus === 'capture') {
          if (fraudStatus === 'challenge') newStatus = 'PENDING';
          else if (fraudStatus === 'accept') newStatus = 'SUCCESS';
      } else if (transactionStatus === 'settlement') {
          newStatus = 'SUCCESS';
      } else if (transactionStatus === 'cancel' || transactionStatus === 'deny' || transactionStatus === 'expire') {
          newStatus = 'FAILED';
      } else if (transactionStatus === 'pending') {
          newStatus = 'PENDING';
      }

      if (newStatus !== donation.status) {
        donation = await prisma.donation.update({
          where: { orderId },
          data: { status: newStatus },
        });
      }
    } catch (e) {
      console.error("Gagal sinkronisasi status Midtrans untuk invoice", e);
    }
  }

  const isSuccess = donation.status === "SUCCESS";
  const isPending = donation.status === "PENDING";

  const formatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });

  const dateStr = new Date(donation.createdAt).toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50/30 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
          
          {/* ───── Islamic Geometric Header ───── */}
          <div className="relative overflow-hidden">
            {/* Background gradient */}
            <div className={`px-8 pt-10 pb-12 text-center relative z-10 ${
              isSuccess ? "bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800" 
              : isPending ? "bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700" 
              : "bg-gradient-to-br from-red-500 via-red-600 to-red-700"
            }`}>
              {/* Geometric mashrabiya pattern overlay */}
              <div className="absolute inset-0 opacity-[0.07]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
              
              {/* Crescent Moon Icon */}
              <div className="mb-4 flex justify-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center ${
                  isSuccess ? "bg-white/20" : isPending ? "bg-white/20" : "bg-white/20"
                } backdrop-blur-sm border border-white/20`}>
                  {isSuccess ? (
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  ) : isPending ? (
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  ) : (
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  )}
                </div>
              </div>

              <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">
                {isSuccess ? "Jazākallāhu Khairan!" : isPending ? "Menunggu Pembayaran" : "Pembayaran Gagal"}
              </h1>
              <p className="text-white/80 text-sm">
                {isSuccess 
                  ? "Terima kasih atas kebaikan hati Anda. Semoga Allah membalasnya dengan berlipat ganda." 
                  : isPending 
                  ? "Silakan selesaikan pembayaran Anda melalui metode yang dipilih." 
                  : "Maaf, transaksi Anda gagal atau telah kedaluwarsa."}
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
            <div className="h-2 bg-gradient-to-r from-emerald-200 via-amber-300 to-emerald-200" />
          </div>

          {/* ───── Body ───── */}
          <div className="p-8">
            {/* Ornamental section title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-200 to-transparent" />
              <h2 className="text-sm font-bold text-emerald-700 uppercase tracking-widest">Detail Transaksi</h2>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-200 to-transparent" />
            </div>
            
            <div className="space-y-0 mb-8">
              {/* Row */}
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
                <span className="text-sm text-gray-500 font-medium">Email</span>
                <span className="text-sm text-gray-900 font-bold">{donation.donatorEmail}</span>
              </div>
              <div className="flex justify-between py-4 border-b border-dashed border-emerald-100">
                <span className="text-sm text-gray-500 font-medium">Tanggal</span>
                <span className="text-sm text-gray-900 font-bold">{dateStr}</span>
              </div>
              <div className="flex justify-between py-4 border-b border-dashed border-emerald-100">
                <span className="text-sm text-gray-500 font-medium">Jenis Donasi</span>
                <span className="text-sm text-gray-900 font-bold">{donation.donationType}</span>
              </div>

              {/* Total Amount — highlighted */}
              <div className="flex justify-between items-center py-5 mt-2 px-5 bg-gradient-to-r from-emerald-50 to-amber-50/50 rounded-xl border border-emerald-100">
                <span className="text-base font-extrabold text-emerald-800">Total Donasi</span>
                <span className="text-2xl font-extrabold text-emerald-700">
                  {formatter.format(donation.amount || 0)}
                </span>
              </div>
            </div>

            {/* Donor message */}
            {donation.message && (
              <div className="mb-8 p-5 bg-amber-50/60 rounded-xl border border-amber-100">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">Pesan Donatur</span>
                </div>
                <p className="text-gray-700 italic text-sm leading-relaxed">&ldquo;{donation.message}&rdquo;</p>
              </div>
            )}

            {/* ───── Pesan & Doa Pengurus ───── */}
            <div className="mb-8 relative overflow-hidden">
              <div className="p-6 bg-gradient-to-br from-emerald-50 via-white to-amber-50/40 rounded-xl border border-emerald-100">
                {/* Decorative corner */}
                <div className="absolute top-2 right-3 text-emerald-200/60">
                  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                </div>

                <div className="text-center mb-3">
                  <p className="text-emerald-700 font-bold text-lg mb-1">بسم الله الرحمن الرحيم</p>
                  <div className="h-px w-16 bg-gradient-to-r from-transparent via-emerald-300 to-transparent mx-auto" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed text-center italic mb-4">
                  &ldquo;Semoga Allah SWT menerima amal kebaikan Anda dan membalasnya dengan pahala yang berlipat ganda. 
                  Donasi Anda akan kami salurkan dengan amanah kepada mereka yang membutuhkan. 
                  Jazākumullāhu Khairan Kathīrā.&rdquo;
                </p>
                <div className="text-center">
                  <p className="text-sm font-bold text-emerald-800">Pengurus Yayasan Al-Ikhlas</p>
                  <p className="text-xs text-gray-500">Hatur nuhun, mugia Allah SWT ngaberkahan sadayana</p>
                </div>
              </div>
            </div>

            {/* ───── Footer mashrabiya border ───── */}
            <div className="h-1 bg-gradient-to-r from-emerald-200 via-amber-300 to-emerald-200 rounded-full mb-6" />

            <div className="flex gap-4">
              <Link 
                href="/laporan" 
                className="w-full text-center px-6 py-3.5 bg-emerald-700 text-white rounded-xl font-bold hover:bg-emerald-800 transition-colors shadow-md"
              >
                Lihat Laporan Donasi
              </Link>
              {!isSuccess && (
                <Link 
                  href="/donasi/uang" 
                  className="w-full text-center px-6 py-3.5 bg-white border-2 border-emerald-200 text-emerald-700 rounded-xl font-bold hover:bg-emerald-50 transition-colors"
                >
                  Donasi Ulang
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Watermark */}
        <p className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Yayasan Al-Ikhlas • Invoice #{donation.orderId}
        </p>
      </div>
    </div>
  );
}
