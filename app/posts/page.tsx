import { CreatePostForm } from "@/components/CreatePostForm";
import { posts } from "@/db/schema";
import { db } from "@/lib/db";

// get all posts to display
async function getPosts() {

    try {
        return await db.select().from(posts);

    } catch (error) {
        return error instanceof Error ? error.message : "An error occurred";
    }
}

export default async function PostsPage() {


    const posts = await getPosts();

    if (typeof posts === "string") {
        return (
            <div className="bg-white h-screen w-full p-10 space-y-2 flex flex-col justify-center items-center">
                <p className="text-md text-black font-medium">An error occurred fetching posts.</p>
            </div>
        )
    }

    console.log(posts);

    return (
        <div className="flex flex-col justify-center items-center bg-white min-h-screen space-y-2">
            <p className="text-xl text-black font-bold">Posts</p>
            <ul className="text-sm text-black font-normal list-disc">{

                posts.map((post, index) => (
                    <div key={index} className="flex flex-col items-start space-y-2">
                        <li className="text-black tex-md font-normal">{post.title}</li>
                        <li className="text-black tex-md font-normal">{post.content}</li>
                    </div>
                ))}

            </ul>
            <CreatePostForm />
        </div>
    )

}