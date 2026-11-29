import { NextResponse } from "next/server";
import {
  getStoreSettings,
  updateDefaultMarkupAdmin,
  updateStoreSettingsAdmin,
  getFinancialOverviewAdmin,
} from "@/lib/store";

export async function GET() {
  try {
    const settings = getStoreSettings();
    const overview = getFinancialOverviewAdmin();
    return NextResponse.json({ settings, overview });
  } catch {
    return NextResponse.json({ error: "Failed to load store settings." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // If whole settings payload or activeSale payload provided
    if (body.settings || body.activeSale !== undefined || body.flatShippingFee !== undefined) {
      const payload = body.settings || body;
      const updated = updateStoreSettingsAdmin(payload);
      return NextResponse.json({ success: true, settings: updated });
    }

    // Default markup update
    if (body.defaultMarkup !== undefined && !isNaN(Number(body.defaultMarkup))) {
      const result = updateDefaultMarkupAdmin(Number(body.defaultMarkup));
      return NextResponse.json({ success: true, ...result });
    }

    return NextResponse.json({ error: "Invalid settings payload." }, { status: 400 });
  } catch (err) {
    console.error("Settings update error:", err);
    return NextResponse.json({ error: "Failed to update store settings." }, { status: 500 });
  }
}
