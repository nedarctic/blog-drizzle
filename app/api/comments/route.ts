import { comments } from "@/db/schema";
import { db } from "@/lib/db";
import { NextResponse, NextRequest } from "next/server";

export async function GET () {

    try {
        const allComments = await db.select().from(comments);

        return NextResponse.json(allComments);

    } catch (error) {
        return NextResponse.json({error: error instanceof Error ? error.message : "Unknown error"});

    }
}

export async function POST (req: NextRequest) {

    try {
        const body = await req.json();

        await db.insert(comments).values({
            authorId: body.authorId,
            content: body.content,
            postId: body.postId,            
        });

        return NextResponse.json({success: true});
        
    } catch (error) {
        return NextResponse.json({error: error instanceof Error ? error.message : "Unknown error"});

    }
}