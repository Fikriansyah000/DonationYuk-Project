import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      name, 
      email, 
      phone, 
      address, 
      itemName, 
      itemQuantity, 
      deliveryMethod,
      message,
      isAnonymous 
    } = body;

    const orderId = `BARANG-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    await prisma.donation.create({
      data: {
        orderId,
        donatorName: name,
        donatorEmail: email,
        donatorPhone: phone || null,
        address: address || null,
        donationType: "BARANG",
        itemName,
        itemQuantity: parseInt(itemQuantity),
        deliveryMethod,
        message: message || null,
        isAnonymous: !!isAnonymous,
        status: "PENDING", // Donasi barang tercatat PENDING hingga dikonfirmasi admin
      },
    });

    return NextResponse.json({ success: true, orderId });
  } catch (error: any) {
    console.error("Error creating barang donation:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
