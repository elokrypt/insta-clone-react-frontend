/*
// :author Marcel 'elokrypt' Bx.
// :email  codex747.fromhell@keemail.me
// :date   12/30/2025, 7:01:51 PM
// :uuid   {ea5df502-7dc1-4b7e-80c0-f2a2956c31a1}
*/
import type { Post } from "~/schemas/post.schema";

export function PostCard({ post }: { post: Post }) {
    return (
        <div className="w-full max-w-lg mx-auto rounded-lg overflow-hidden border bg-white mb-6">
            <div className="p-4">
                <p className="font-bold">webeet_user</p>
            </div>
            <img
                src={post.img_url}
                alt={post.caption || "Instagram post"}
                className="w-full h-auto aspect-square object-cover"
            />
            <div className="p-4">
                <p>
                    <span className="font-bold mr-2">webeet_user</span>
                    {post.caption}
                </p>
            </div>
        </div>
    );
}
