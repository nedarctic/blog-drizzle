import { users } from "@/db/schema";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function GET() {
    try {
        const allUsers = await db.select().from(users);

        return NextResponse.json(allUsers);

    } catch (error) {
        return NextResponse.json({error: error instanceof Error ? error.message : "Unknown error" })
    }
}

export async function POST(req: NextRequest) {
    const body = await req.json();

    try {
        await db.insert(users).values({
            email: body.email,
            name: body.name,
            password: body.password,
        });

        return NextResponse.json({ success: true })

    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" })
    }

}