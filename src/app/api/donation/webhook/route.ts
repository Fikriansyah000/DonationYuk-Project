import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const notification = await request.json();
    
    // Validasi signature key (idealnya ditambahkan di production)
    // const hash = crypto.createHash('sha512').update(notification.order_id + notification.status_code + notification.gross_amount + process.env.MIDTRANS_SERVER_KEY).digest('hex');
    // if (notification.signature_key !== hash) return NextResponse.json({ error: "Invalid signature" }, { status: 403 });

    const { order_id, transaction_status, payment_type } = notification;

    let status = "PENDING";
    
    if (transaction_status === 'capture' || transaction_status === 'settlement') {
      status = "SUCCESS";
    } else if (transaction_status === 'cancel' || transaction_status === 'deny' || transaction_status === 'expire') {
      status = "FAILED";
    } else if (transaction_status === 'pending') {
      status = "PENDING";
    }

    // Update database
    await prisma.donation.update({
      where: { orderId: order_id },
      data: { 
        status,
        paymentType: payment_type
      }
    });

    return NextResponse.json({ success: true, message: "Webhook processed" });
  } catch (error: any) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: "Gagal memproses webhook", details: error.message }, { status: 500 });
  }
}
