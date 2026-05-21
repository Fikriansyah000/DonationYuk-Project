"use client";

import { useState, useEffect, useRef } from "react";
import { CreditCard, ShieldCheck, Loader2, CheckCircle2 } from "lucide-react";
import Link from "next/link";

declare global {
  interface Window {
    snap: {
      pay: (token: string, options: {
        onSuccess: (result: any) => void;
        onPending: (result: any) => void;
        onError: (result: any) => void;
        onClose: () => void;
      }) => void;
    };
  }
}

export default function PembayaranPage() {
  const [snapReady, setSnapReady] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [donorName, setDonorName] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);
  const snapLoadedRef = useRef(false);

  useEffect(() => {
    // Ambil data transaksi dari sessionStorage (diset oleh halaman form)
    const pendingTx = sessionStorage.getItem("pendingTransaction");
    if (pendingTx) {
      const data = JSON.parse(pendingTx);
      setOrderId(data.orderId);
      setToken(data.token);
      setDonorName(data.donorName);
      setAmount(data.amount);
    }
  }, []);

  useEffect(() => {
    // Muat Snap.js secara manual agar kita bisa track kapan sudah ready
    if (snapLoadedRef.current) return;
    snapLoadedRef.current = true;

    const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;
    if (!clientKey) {
      console.error("Missing NEXT_PUBLIC_MIDTRANS_CLIENT_KEY");
      return;
    }
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute("data-client-key", clientKey);
    script.onload = () => {
      setSnapReady(true);
    };
    script.onerror = () => {
      console.error("Gagal memuat Snap.js");
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup jika component unmount sebelum script loaded
    };
  }, []);

  const handlePay = () => {
    if (!token || !window.snap) return;
    setIsPaying(true);

    window.snap.pay(token, {
      onSuccess: async (result: any) => {
        console.log("Success", result);
        try {
          await fetch("/api/donation/success", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId: result.order_id }),
          });
        } catch (err) {
          console.error(err);
        }
        sessionStorage.removeItem("pendingTransaction");
        window.location.href = `/donasi/invoice/${result.order_id}`;
      },
      onPending: (result: any) => {
        console.log("Pending", result);
        sessionStorage.removeItem("pendingTransaction");
        window.location.href = `/donasi/invoice/${result.order_id}`;
      },
      onError: (result: any) => {
        console.log("Error", result);
        setIsPaying(false);
        alert("Pembayaran gagal. Silakan coba lagi.");
      },
      onClose: () => {
        console.log("Popup ditutup oleh pengguna");
        setIsPaying(false);
      },
    });
  };

  if (!token || !orderId) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center max-w-md">
          <Loader2 className="w-12 h-12 text-brand-500 mx-auto mb-4 animate-spin" />
          <h1 className="text-xl font-bold text-gray-900 mb-2">Tidak Ada Transaksi</h1>
          <p className="text-gray-600 mb-6">
            Anda belum mengisi formulir donasi. Silakan isi formulir terlebih dahulu.
          </p>
          <Link
            href="/donasi/uang"
            className="px-6 py-3 bg-brand-600 text-white rounded-md font-bold hover:bg-brand-700 transition-colors"
          >
            Kembali ke Form Donasi
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-brand-600 py-16 px-4 text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
          <CreditCard className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Pembayaran</h1>
        <p className="text-brand-100 max-w-2xl mx-auto">
          Registrasi berhasil! Selesaikan pembayaran Anda sekarang.
        </p>
      </div>

      <div className="max-w-xl mx-auto px-4 mt-8">
        <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200 relative z-10 -mt-10">
          {/* Ringkasan Transaksi */}
          <h2 className="text-xl font-bold text-gray-900 mb-6">Ringkasan Donasi</h2>

          <div className="space-y-4 mb-8">
            <div className="flex justify-between border-b border-gray-100 pb-3">
              <span className="text-gray-500">Order ID</span>
              <span className="text-gray-800 font-mono text-sm">{orderId}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-3">
              <span className="text-gray-500">Nama Donatur</span>
              <span className="text-gray-800 font-bold">{donorName}</span>
            </div>
            <div className="flex justify-between items-center bg-gray-50 rounded-lg p-4">
              <span className="text-gray-800 font-bold text-lg">Total Pembayaran</span>
              <span className="text-brand-600 font-bold text-2xl">
                Rp {amount.toLocaleString("id-ID")}
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm text-blue-800">
            <p className="font-bold mb-1">ℹ️ Cara Pembayaran:</p>
            <p>Klik tombol di bawah untuk membuka jendela pembayaran. Anda bisa memilih metode pembayaran (QRIS, Transfer Bank, E-Wallet, dll). Jendela akan tetap terbuka sampai pembayaran selesai.</p>
          </div>

          {/* Tombol Bayar */}
          <button
            onClick={handlePay}
            disabled={!snapReady || isPaying}
            className="w-full py-4 bg-brand-600 hover:bg-accent-500 text-white rounded-md font-bold text-lg transition-all shadow-md hover:shadow-lg disabled:opacity-70 flex items-center justify-center gap-3"
          >
            {!snapReady ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Memuat Sistem Pembayaran...
              </>
            ) : isPaying ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Menunggu Pembayaran...
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                Pilih Metode Pembayaran
              </>
            )}
          </button>

          <div className="mt-4 flex items-center justify-center gap-2 text-gray-400 text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Transaksi Aman & Terenkripsi oleh Midtrans</span>
          </div>
        </div>
      </div>
    </div>
  );
}
