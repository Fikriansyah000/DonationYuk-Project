import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

/**
 * Midtrans Notification URL (Webhook)
 * 
 * Endpoint ini dipanggil oleh server Midtrans setiap kali ada perubahan status transaksi.
 * Ini adalah cara paling reliable untuk update status pembayaran karena bersifat
 * server-to-server (tidak tergantung browser user).
 * 
 * Setting di Dashboard Midtrans:
 * Settings → Configuration → Payment Notification URL
 * URL: https://domain-anda.com/api/midtrans/notification
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      order_id,
      transaction_status,
      fraud_status,
      payment_type,
      status_code,
      gross_amount,
      signature_key,
    } = body;

    // 1. Verifikasi signature untuk keamanan
    const serverKey = process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-XYgkjHAq8yV7CHmKWh6PIKc1";
    const expectedSignature = crypto
      .createHash("sha512")
      .update(order_id + status_code + gross_amount + serverKey)
      .digest("hex");

    if (signature_key !== expectedSignature) {
      console.error("Invalid signature for order:", order_id);
      return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
    }

    // 2. Tentukan status berdasarkan response Midtrans
    let newStatus = "PENDING";

    if (transaction_status === "capture") {
      if (fraud_status === "accept") {
        newStatus = "SUCCESS";
      } else if (fraud_status === "challenge") {
        newStatus = "PENDING"; // Perlu review manual
      }
    } else if (transaction_status === "settlement") {
      newStatus = "SUCCESS";
    } else if (
      transaction_status === "cancel" ||
      transaction_status === "deny" ||
      transaction_status === "expire"
    ) {
      newStatus = "FAILED";
    } else if (transaction_status === "pending") {
      newStatus = "PENDING";
    }

    // 3. Update status di database
    await prisma.donation.updateMany({
      where: { orderId: order_id },
      data: {
        status: newStatus,
        paymentType: payment_type || null,
      },
    });

    console.log(`[Webhook] Order ${order_id}: ${transaction_status} → ${newStatus}`);

    // Midtrans mengharapkan response 200 OK
    return NextResponse.json({ status: "OK" });
  } catch (error: any) {
    console.error("Webhook Error:", error);
    // Tetap return 200 agar Midtrans tidak retry terus-menerus
    return NextResponse.json({ status: "OK", error: error.message });
  }
}
