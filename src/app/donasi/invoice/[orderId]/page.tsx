import { prisma } from "@/lib/prisma";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";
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
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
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

  return (
    <div className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className={`p-8 text-center ${isSuccess ? "bg-emerald-500" : isPending ? "bg-amber-500" : "bg-red-500"}`}>
            {isSuccess ? (
              <CheckCircle2 className="w-20 h-20 text-white mx-auto mb-4" />
            ) : isPending ? (
              <Clock className="w-20 h-20 text-white mx-auto mb-4" />
            ) : (
              <AlertCircle className="w-20 h-20 text-white mx-auto mb-4" />
            )}
            <h1 className="text-3xl font-bold text-white mb-2">
              {isSuccess ? "Pembayaran Berhasil!" : isPending ? "Menunggu Pembayaran" : "Pembayaran Gagal"}
            </h1>
            <p className="text-white/90">
              {isSuccess 
                ? "Terima kasih atas donasi Anda. Semoga menjadi amal jariyah." 
                : isPending 
                ? "Silakan selesaikan pembayaran Anda melalui metode yang dipilih." 
                : "Maaf, transaksi Anda gagal atau telah kedaluwarsa."}
            </p>
          </div>

          {/* Body */}
          <div className="p-8">
            <h2 className="text-xl font-bold text-slate-800 mb-6 border-b pb-2">Detail Transaksi</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between border-b border-gray-100 pb-4">
                <span className="text-slate-500 font-medium">Order ID</span>
                <span className="text-slate-800 font-bold">{donation.orderId}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-4">
                <span className="text-slate-500 font-medium">Nama Donatur</span>
                <span className="text-slate-800 font-bold">{donation.donatorName}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-4">
                <span className="text-slate-500 font-medium">Email</span>
                <span className="text-slate-800 font-bold">{donation.donatorEmail}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-4">
                <span className="text-slate-500 font-medium">Jenis Donasi</span>
                <span className="text-slate-800 font-bold">{donation.donationType}</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                <span className="text-slate-800 font-bold text-lg">Total Donasi</span>
                <span className="text-brand-600 font-bold text-2xl">
                  Rp {donation.amount?.toLocaleString("id-ID")}
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <Link 
                href="/laporan" 
                className="w-full text-center px-6 py-3 bg-brand-600 text-white rounded-md font-bold hover:bg-brand-700 transition-colors"
              >
                Lihat Laporan Donasi
              </Link>
              {!isSuccess && (
                <Link 
                  href="/donasi/uang" 
                  className="w-full text-center px-6 py-3 bg-white border border-gray-300 text-slate-700 rounded-md font-bold hover:bg-gray-50 transition-colors"
                >
                  Donasi Ulang
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
