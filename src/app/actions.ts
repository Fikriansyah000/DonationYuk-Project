"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitAidRequest(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const dateStr = formData.get("date") as string;
    const city = formData.get("city") as string;
    const phone = formData.get("phone") as string;
    const message = formData.get("message") as string;

    if (!name || !email || !dateStr || !city || !phone || !message) {
      return { success: false, error: "Semua kolom wajib diisi." };
    }

    await prisma.aidRequest.create({
      data: {
        name,
        email,
        date: new Date(dateStr),
        city,
        phone,
        message,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Error submitting aid request:", error);
    return { success: false, error: "Terjadi kesalahan saat menyimpan data." };
  }
}
