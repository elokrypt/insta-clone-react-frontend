/*
// :author Marcel 'elokrypt' Bx.
// :email  codex747.fromhell@keemail.me
// :date   12/30/2025, 7:03:48 PM
// :uuid   {be59aeac-73b3-4cc6-b68a-5c99a8fc39b8}
*/
import { useLoaderData } from "react-router";
import { api } from "~/services/api";
import { postsSchema, type Post } from "~/schemas/post.schema";
import { PostCard } from "~/components/PostCard";

export async function loader() {
    try {
        const response = await api.get("/posts");
        return postsSchema.parse(response.data);
    } catch (error) {
        console.error("Failed to load posts:", error);
        throw new Response("Could not load posts.", { status: 500 });
    }
}

export default function PostsGrid() {
    const posts = useLoaderData() as Post[];
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
}
