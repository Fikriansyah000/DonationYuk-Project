import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AdminDashboard from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // 1. Cek sesi admin
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.get("admin_session")?.value === "true";

  if (!isLoggedIn) {
    redirect("/admin/login");
  }

  // 2. Fetch seluruh data donasi barang
  const donations = await prisma.donation.findMany({
    where: {
      donationType: "BARANG",
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Konversi objek Date ke string agar serializable
  const serializedDonations = donations.map((d) => ({
    ...d,
    createdAt: d.createdAt.toISOString(),
    updatedAt: d.updatedAt.toISOString(),
  }));

  return <AdminDashboard initialDonations={serializedDonations} />;
}
