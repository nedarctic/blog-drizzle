import { posts } from "@/db/schema";
import { db } from "@/lib/db";
import { NextResponse, NextRequest } from "next/server";

export async function GET() {

    try {
        const allPosts = await db.select().from(posts);

        return NextResponse.json(allPosts);

    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" });

    }

}

export async function POST(req: NextRequest) {

    try {
        const body = await req.json();

        await db.insert(posts).values({
            authorId: body.authorId,
            title: body.title,
            content: body.content,
            published: body.published,
        });

        return NextResponse.json({ success: true });

    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" });
    }
}