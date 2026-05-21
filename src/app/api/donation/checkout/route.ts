import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import Midtrans from "midtrans-client";

// Create Core API / Snap instance
const snap = new Midtrans.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-XYgkjHAq8yV7CHmKWh6PIKc1",
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "SB-Mid-client-sLi-xaWwMjo_7yGf",
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, address, amount, message, isAnonymous } = body;

    // 1. Buat record di database dengan status PENDING
    const orderId = `DONASI-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    const donation = await prisma.donation.create({
      data: {
        orderId,
        donatorName: name,
        donatorEmail: email,
        donatorPhone: phone || null,
        address: address || null,
        amount: parseInt(amount),
        message: message || null,
        isAnonymous: isAnonymous || false,
        donationType: "UANG",
        status: "PENDING",
      },
    });

    // 2. Siapkan parameter untuk Midtrans Snap
    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: parseInt(amount),
      },
      customer_details: {
        first_name: name,
        email: email,
        phone: phone || "",
        billing_address: {
          first_name: name,
          email: email,
          phone: phone || "",
          address: address || "",
        },
      },
      item_details: [
        {
          id: "DONASI-UANG",
          price: parseInt(amount),
          quantity: 1,
          name: "Donasi Yayasan Al-Ikhlas",
        },
      ],
    };

    // 3. Dapatkan Snap Token dari Midtrans
    const transaction = await snap.createTransaction(parameter);
    
    // 4. Update record dengan token (opsional, untuk referensi)
    await prisma.donation.update({
      where: { id: donation.id },
      data: { snapToken: transaction.token },
    });

    return NextResponse.json({
      token: transaction.token,
      redirect_url: transaction.redirect_url,
      orderId: orderId,
    });
  } catch (error: any) {
    console.error("Midtrans Error:", error);
    return NextResponse.json(
      { error: "Gagal memproses pembayaran", details: error.message },
      { status: 500 }
    );
  }
}
