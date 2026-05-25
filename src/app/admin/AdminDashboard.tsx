"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Package, 
  Search, 
  CheckCircle, 
  Clock, 
  LogOut, 
  ExternalLink, 
  Truck, 
  MapPin, 
  Check, 
  ClipboardList,
  AlertCircle
} from "lucide-react";
import Link from "next/link";

interface DonationItem {
  id: string;
  orderId: string;
  donatorName: string;
  donatorEmail: string;
  donatorPhone: string | null;
  address: string | null;
  amount: number | null;
  message: string | null;
  isAnonymous: boolean;
  donationType: string;
  itemName: string | null;
  itemQuantity: number | null;
  deliveryMethod: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface AdminDashboardProps {
  initialDonations: DonationItem[];
}

export default function AdminDashboard({ initialDonations }: AdminDashboardProps) {
  const router = useRouter();
  const [donations, setDonations] = useState<DonationItem[]>(initialDonations);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "PENDING" | "SUCCESS">("ALL");
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      console.error("Gagal logout:", err);
    }
  };

  const handleConfirmReceipt = async (orderId: string) => {
    setActionLoading(true);
    setErrorMessage("");
    try {
      const response = await fetch("/api/admin/confirm-barang", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const data = await response.json();

      if (data.success) {
        // Update state lokal
        setDonations((prev) =>
          prev.map((d) => (d.orderId === orderId ? { ...d, status: "SUCCESS" } : d))
        );
        setConfirmingId(null);
      } else {
        setErrorMessage(data.error || "Gagal mengonfirmasi penerimaan barang.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Terjadi kesalahan sistem.");
    } finally {
      setActionLoading(false);
    }
  };

  // Filter & Search data
  const filteredDonations = donations.filter((d) => {
    const matchesStatus = filterStatus === "ALL" || d.status === filterStatus;
    const matchesSearch =
      d.donatorName.toLowerCase().includes(search.toLowerCase()) ||
      d.orderId.toLowerCase().includes(search.toLowerCase()) ||
      (d.itemName && d.itemName.toLowerCase().includes(search.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  // Hitung statistik
  const totalPending = donations.filter((d) => d.status === "PENDING").length;
  const totalSuccess = donations.filter((d) => d.status === "SUCCESS").length;
  const totalQuantityReceived = donations
    .filter((d) => d.status === "SUCCESS")
    .reduce((sum, d) => sum + (d.itemQuantity || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      
      {/* ───── NAVBAR ADMIN ───── */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-700 rounded-full flex items-center justify-center shadow-md">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-slate-900 tracking-tight block">
                  Yayasan <span className="text-emerald-700">Al-Ikhlas</span>
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block -mt-0.5">
                  Dashboard Logistik Admin
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                href="/laporan" 
                target="_blank" 
                className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100 transition-colors"
              >
                <span>Buka Laporan Publik</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
              <button 
                onClick={handleLogout} 
                className="text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ───── STATS BOARD ───── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 flex items-center gap-5">
            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center text-amber-700 shrink-0">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Menunggu Penerimaan</p>
              <h2 className="text-2xl font-black text-slate-800">{totalPending} <span className="text-sm font-medium text-slate-400">Paket</span></h2>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700 shrink-0">
              <CheckCircle className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Sukses Diterima</p>
              <h2 className="text-2xl font-black text-slate-800">{totalSuccess} <span className="text-sm font-medium text-slate-400">Donasi</span></h2>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 flex items-center gap-5">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700 shrink-0">
              <ClipboardList className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Volume Barang Diterima</p>
              <h2 className="text-2xl font-black text-slate-800">{totalQuantityReceived} <span className="text-sm font-medium text-slate-400">Dus/Paket</span></h2>
            </div>
          </div>
        </div>

        {/* ───── FILTER & SEARCH BAR ───── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2 w-full md:w-auto border-b md:border-none border-slate-100 pb-3 md:pb-0">
            <button
              onClick={() => setFilterStatus("ALL")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterStatus === "ALL" 
                  ? "bg-slate-900 text-white shadow-xs" 
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600"
              }`}
            >
              Semua Barang
            </button>
            <button
              onClick={() => setFilterStatus("PENDING")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterStatus === "PENDING" 
                  ? "bg-amber-600 text-white shadow-xs" 
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600"
              }`}
            >
              Menunggu ({totalPending})
            </button>
            <button
              onClick={() => setFilterStatus("SUCCESS")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterStatus === "SUCCESS" 
                  ? "bg-emerald-700 text-white shadow-xs" 
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600"
              }`}
            >
              Diterima ({totalSuccess})
            </button>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari Donatur, ID, atau Nama Barang..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none text-xs font-semibold"
            />
          </div>
        </div>

        {/* ───── ERROR BAR ───── */}
        {errorMessage && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3 text-sm mb-6 animate-pulse">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* ───── MAIN TABLE ───── */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="py-4 px-6 font-bold text-slate-600 text-xs uppercase tracking-wider">Tanggal</th>
                  <th className="py-4 px-6 font-bold text-slate-600 text-xs uppercase tracking-wider">Order ID</th>
                  <th className="py-4 px-6 font-bold text-slate-600 text-xs uppercase tracking-wider">Donatur</th>
                  <th className="py-4 px-6 font-bold text-slate-600 text-xs uppercase tracking-wider">Spesifikasi Barang</th>
                  <th className="py-4 px-6 font-bold text-slate-600 text-xs uppercase tracking-wider">Penyerahan</th>
                  <th className="py-4 px-6 font-bold text-slate-600 text-xs uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 font-bold text-slate-600 text-xs uppercase tracking-wider text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredDonations.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                      Tidak ada data donasi barang yang sesuai filter.
                    </td>
                  </tr>
                ) : (
                  filteredDonations.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Tanggal */}
                      <td className="py-4 px-6 whitespace-nowrap text-slate-500 font-semibold">
                        {new Date(d.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
                        })}
                      </td>

                      {/* Order ID */}
                      <td className="py-4 px-6 whitespace-nowrap">
                        <Link 
                          href={`/donasi/barang/invoice/${d.orderId}`} 
                          target="_blank"
                          className="font-bold font-mono text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
                        >
                          {d.orderId}
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </td>

                      {/* Donatur */}
                      <td className="py-4 px-6">
                        <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
                          {d.donatorName}
                          {d.isAnonymous && (
                            <span className="px-1.5 py-0.5 rounded-sm bg-slate-100 text-slate-500 font-bold text-[9px]">ANONIM</span>
                          )}
                        </div>
                        <div className="text-slate-500 mt-0.5 font-medium">{d.donatorEmail}</div>
                        <div className="text-slate-500 font-bold">{d.donatorPhone || "—"}</div>
                      </td>

                      {/* Spesifikasi Barang */}
                      <td className="py-4 px-6">
                        <div className="font-extrabold text-slate-900">{d.itemName}</div>
                        <div className="text-slate-500 font-bold mt-0.5">Jumlah: <span className="text-emerald-700">{d.itemQuantity} Paket/Dus</span></div>
                        {d.message && (
                          <div className="mt-1 text-[10px] text-slate-400 italic max-w-44 truncate" title={d.message}>
                            &ldquo;{d.message}&rdquo;
                          </div>
                        )}
                      </td>

                      {/* Penyerahan */}
                      <td className="py-4 px-6 whitespace-nowrap">
                        {d.deliveryMethod === "KIRIM_MANDIRI" ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 font-bold text-[10px]">
                            <Truck className="w-3 h-3" />
                            Kirim Mandiri
                          </span>
                        ) : (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100 font-bold text-[10px]">
                              <MapPin className="w-3 h-3" />
                              Jemput Kurir
                            </span>
                            <div className="text-[10px] text-slate-400 max-w-36 truncate font-medium" title={d.address || ""}>
                              Loc: {d.address}
                            </div>
                          </div>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          d.status === "SUCCESS"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            : "bg-amber-50 text-amber-700 border border-amber-100 animate-pulse"
                        }`}>
                          {d.status === "SUCCESS" ? "Diterima" : "Menunggu"}
                        </span>
                      </td>

                      {/* Aksi */}
                      <td className="py-4 px-6 text-center whitespace-nowrap">
                        {d.status === "PENDING" ? (
                          confirmingId === d.orderId ? (
                            <div className="flex items-center justify-center gap-2">
                              <button
                                disabled={actionLoading}
                                onClick={() => handleConfirmReceipt(d.orderId)}
                                className="px-2.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-300 text-white rounded-lg font-bold transition-all shadow-xs cursor-pointer"
                              >
                                {actionLoading ? "..." : <Check className="w-3.5 h-3.5" />}
                              </button>
                              <button
                                disabled={actionLoading}
                                onClick={() => setConfirmingId(null)}
                                className="px-2.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-lg font-bold transition-all cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmingId(d.orderId)}
                              className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold transition-all shadow-xs inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              Tandai Diterima
                            </button>
                          )
                        ) : (
                          <span className="text-slate-400 font-bold flex items-center justify-center gap-1">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            Selesai
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
