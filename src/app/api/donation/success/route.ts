import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { orderId } = await request.json();

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 });
    }

    await prisma.donation.updateMany({
      where: { orderId: orderId },
      data: { status: "SUCCESS" },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Success Update Error:", error);
    return NextResponse.json(
      { error: "Gagal mengupdate status", details: error.message },
      { status: 500 }
    );
  }
}
