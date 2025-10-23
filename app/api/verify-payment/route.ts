import { NextResponse } from "next/server";
import { polar } from "@/lib/polar";
import { getServerSession } from "next-auth";

export async function GET() {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    // Cast the request to any to allow filtering by customer email even if the type doesn't expose it
    const completedCheckouts = await polar.checkouts.list({
      customerEmail: session.user.email,
      status: "completed",
    } as any);

    // completedCheckouts is a PageIterator<CheckoutsListResponse,...>, so iterate pages and check each page's items
    let hasPaid = false;
    for await (const page of completedCheckouts) {
      // Some response shapes use `items`, others use `data` (or different keys) — cast to any to safely access either shape
      const items = (page as any).items ?? (page as any).data ?? [];
      if (Array.isArray(items) && items.length > 0) {
        hasPaid = true;
        break;
      }
    }

    return NextResponse.json({ hasPaid });
  } catch (err) {
    console.error("Payment verification error:", err);
    return NextResponse.json(
      { error: "Payment verification failed" },
      { status: 500 }
    );
  }
}
// import { NextResponse } from "next/server";
// import { polar } from "@/lib/polar";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/lib/authoptions";

// export async function GET() {
//   const session = await getServerSession(authOptions);
//   if (!session?.user?.email) {
//     return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
//   }

//   try {
//     console.log("Checking payments for email:", session.user.email);

//     const completedCheckouts = await polar.checkouts.list({
//       customerEmail: session.user.email,
//       status: "completed",
//     } as any);

//     if (!completedCheckouts) {
//       return NextResponse.json({ hasPaid: false });
//     }

//     let hasPaid = false;
//     for await (const page of completedCheckouts) {
//       const items = (page as any).items ?? (page as any).data ?? [];
//       if (Array.isArray(items) && items.length > 0) {
//         hasPaid = true;
//         break;
//       }
//     }

//     return NextResponse.json({ hasPaid });
//   } catch (err) {
//     console.error("Payment verification error:", err);
//     return NextResponse.json(
//       { error: "Payment verification failed" },
//       { status: 500 }
//     );
//   }
// }
