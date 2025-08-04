
import { readDb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const { user } = await readDb();
        const role = user?.role || 'کارفرما'; // Default to 'کارفرما' if not found
        const kycStatus = user?.kycStatus || 'none';
        return NextResponse.json({ role, kycStatus });
    } catch (error) {
        console.error("Failed to read user data from DB:", error);
        return NextResponse.json({ role: 'کارفرما', kycStatus: 'none' }, { status: 500 });
    }
}
