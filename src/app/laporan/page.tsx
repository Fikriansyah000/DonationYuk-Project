import { prisma } from "@/lib/prisma";
import { CheckCircle2, TrendingUp, Users } from "lucide-react";
import Midtrans from "midtrans-client";

// Opt out of static caching for real-time data
export const dynamic = "force-dynamic";

const coreApi = new Midtrans.CoreApi({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-XYgkjHAq8yV7CHmKWh6PIKc1",
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "SB-Mid-client-sLi-xaWwMjo_7yGf",
});

export default async function LaporanDonasi() {
  // Sync PENDING donations to make the report real-time
  const pendingDonations = await prisma.donation.findMany({
    where: { status: "PENDING", donationType: "UANG" },
    take: 20, // Check up to 20 recent pending donations
    orderBy: { createdAt: "desc" },
  });

  for (const d of pendingDonations) {
    try {
      const statusResponse = await coreApi.transaction.status(d.orderId);
      const transactionStatus = statusResponse.transaction_status;
      const fraudStatus = statusResponse.fraud_status;

      let newStatus = d.status;
      if (transactionStatus === 'capture') {
          if (fraudStatus === 'challenge') newStatus = 'PENDING';
          else if (fraudStatus === 'accept') newStatus = 'SUCCESS';
      } else if (transactionStatus === 'settlement') {
          newStatus = 'SUCCESS';
      } else if (transactionStatus === 'cancel' || transactionStatus === 'deny' || transactionStatus === 'expire') {
          newStatus = 'FAILED';
      }

      if (newStatus !== d.status) {
        await prisma.donation.update({
          where: { id: d.id },
          data: { status: newStatus },
        });
      }
    } catch (e) {
      // Ignore errors for transactions that might not be created in midtrans yet or failed
    }
  }

  // Fetch real-time data
  const donations = await prisma.donation.findMany({
    where: { status: "SUCCESS" },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  // Calculate stats
  const totalAmount = donations
    .filter(d => d.donationType === "UANG" && d.amount)
    .reduce((sum, d) => sum + (d.amount || 0), 0);
  
  const totalBarang = donations.filter(d => d.donationType === "BARANG").length;
  
  const formatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <div className="bg-brand-600 py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Laporan Donasi</h1>
        <p className="text-brand-100 max-w-2xl mx-auto">
          Transparansi adalah kunci kepercayaan. Berikut adalah rekapitulasi langsung transaksi donasi yang telah sukses disalurkan.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Stats Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 relative -mt-20">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 flex items-center gap-6">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Total Dana Terkumpul</p>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{formatter.format(totalAmount)}</h2>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 flex items-center gap-6">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Total Donatur</p>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{donations.length} <span className="text-lg font-medium text-slate-500">Orang</span></h2>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 flex items-center gap-6">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Donasi Barang</p>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{totalBarang} <span className="text-lg font-medium text-slate-500">Paket</span></h2>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-between items-center">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Riwayat Donasi Terbaru</h3>
            <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1.5 rounded-full">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Live Update
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 text-sm tracking-wider">Tanggal</th>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 text-sm tracking-wider">Nama Donatur</th>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 text-sm tracking-wider">Jenis</th>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 text-sm tracking-wider text-right">Nominal / Barang</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {donations.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-500">
                      Belum ada data donasi yang tercatat.
                    </td>
                  </tr>
                ) : (
                  donations.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {new Date(d.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
                        })}
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {/* Sembunyikan nama belakang donatur untuk privasi */}
                          {d.donatorName.replace(/ (\w)/g, ' $1***')}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          d.donationType === 'UANG' 
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                            : d.donationType === 'BARANG'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                            : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                        }`}>
                          {d.donationType}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right font-bold text-slate-900 dark:text-white">
                        {d.donationType === 'UANG' || d.donationType === 'QRIS'
                          ? formatter.format(d.amount || 0)
                          : `${d.itemName} (${d.itemQuantity})`
                        }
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
