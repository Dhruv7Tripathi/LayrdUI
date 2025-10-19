import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const event = body.type;

    if (
      event === "order.paid"
    ) {
      const email = body.data?.customer?.email;

      if (email) {
        await prisma.user.update({
          where: { email },
          data: { isPremium: true },
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Polar webhook error:", err);
    return NextResponse.json(
      { error: "Invalid webhook payload" },
      { status: 400 }
    );
  }
}