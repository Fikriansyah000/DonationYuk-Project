import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    // 1. Verifikasi Session Admin
    const cookieStore = await cookies();
    const isLoggedIn = cookieStore.get("admin_session")?.value === "true";

    if (!isLoggedIn) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    // 2. Ambil data dari body
    const body = await request.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json({ success: false, error: "Order ID required" }, { status: 400 });
    }

    // 3. Update status barang menjadi SUCCESS
    const updatedDonation = await prisma.donation.update({
      where: { orderId },
      data: { status: "SUCCESS" },
    });

    return NextResponse.json({ success: true, updatedDonation });
  } catch (error: any) {
    console.error("Error confirming barang donation:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
