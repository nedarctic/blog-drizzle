"use client"

import { CreatePostAction } from "@/actions/posts.actions"
import { useActionState } from "react"

export function CreatePostForm() {
    const initialState = {
        success: false,
        error: undefined
    }

    const [state, formAction, pending] = useActionState(CreatePostAction, initialState);

    return (
        <form action={formAction} className="flex flex-col justify-center p-10 space-y-2 items-start w-80 rounded-2xl bg-gray-100">

            <div className="flex flex-col items-start w-full">
                <label className="text-gray-500 text-sm font-normal">Author ID</label>
                <input name="authorId" className="rounded-xl text-sm text-black border-2 focus:border-black border-black px-4 py-2 w-full" placeholder="Author ID" required />
            </div>

            <div className="flex flex-col items-start w-full">
                <label className="text-gray-500 text-sm font-normal">Title</label>
                <input name="title" className="rounded-xl text-sm text-black border-2 focus:border-black border-black px-4 py-2 w-full" placeholder="Title" required />
            </div>

            <div className="flex flex-col items-start w-full">
                <label className="text-gray-500 text-sm font-normal">Content</label>
                <textarea name="content" className="rounded-xl text-sm text-black border-2 focus:border-black border-black px-4 py-2 w-full" placeholder="Content" required />
            </div>

            <div className="flex flex-col items-start w-full">
                <label className="text-gray-500 text-sm font-normal">Published</label>
                <input name="published" className="rounded-xl text-sm text-black border-2 focus:border-black border-black px-4 py-2 w-full" placeholder="Published" required />
            </div>

            {state?.error && (<p className="text-red-600 text-sm font-normal">{state.error}</p>)}
            {state?.success && (<p className="text-green-600 text-sm font-normal">Post created successfully!</p>)}

            <button type="submit" className="flex flex-col items-center justify-center px-4 py-2 text-white bg-black rounded-full w-full text-sm font-medium">{pending ? "Creating..." : "Create Post"}</button>

        </form>
    );
}