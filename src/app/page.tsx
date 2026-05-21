import { prisma } from "@/lib/prisma";
import HomeContent from "@/components/home/HomeContent";

// Opt out of static caching for real-time home page data
export const dynamic = "force-dynamic";

export default async function Home() {
  // Fetch recent 5 successful donations for the "Sekilas Laporan" section
  const recentDonations = await prisma.donation.findMany({
    where: { status: "SUCCESS" },
    orderBy: { createdAt: "desc" },
    take: 5,
    select: {
      id: true,
      donatorName: true,
      amount: true,
      createdAt: true,
      isAnonymous: true,
    }
  });

  // Count total donors
  const totalDonors = await prisma.donation.count({
    where: { status: "SUCCESS" }
  });

  return <HomeContent recentDonations={recentDonations} totalDonors={totalDonors} />;
}
