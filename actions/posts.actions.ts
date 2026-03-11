"use server";

import { posts } from "@/db/schema";
import { db } from "@/lib/db";
import { z } from "zod";

// 1. schema for validation
const PostSchema = z.object({
    
    authorId: z.string().min(1, "author ID is required"),
    title: z.string().min(1, "title is required"),
    content: z.string().min(1, "content is required"),
    published: z.string().min(1, "publication info required")
});

// 2. state return type
export type CreatePostState = {
    success?: boolean,
    error?: string,
}

export async function CreatePostAction(prevState: CreatePostState, formData: FormData): Promise<CreatePostState> {

    // 3. parsing using validation schema
    const parsedData = PostSchema.safeParse({
        authorId: formData.get("authorId"),
        title: formData.get("title"),
        content: formData.get("content"),
        published: formData.get("published"),
    });


    // 4. return error message on parse fail
    if(!parsedData.success){
        return ({error: "Invalid info submitted"})
    }

    // 5. try a database insertion, catch if error and return error
    try {
        await db.insert(posts).values({
            authorId: parseInt(parsedData.data.authorId),
            title: parsedData.data.title,
            content: parsedData.data.content,
            published: Boolean(parsedData.data.published),
        });

        return ({success: true});
    } catch (err) {
        return ({error: err instanceof Error ? err.message : "an error occurred"})
    }



}