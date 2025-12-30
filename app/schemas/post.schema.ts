/*
// :author Marcel 'elokrypt' Bx.
// :email  codex747.fromhell@keemail.me
// :date   12/30/2025, 7:00:38 PM
// :uuid   {60521992-36fe-4d53-b588-995c8fce1b04}
*/
import { z } from "zod";

// First, we declare a zod schema
const postSchema = z.object({
    id: z.number(),
    img_url: z.string().url(),
    caption: z.string().nullable(),
    created_at: z.string(),
});

const postsSchema = z.array(postSchema);

// Then, we infer the TypeScript type from the Zod schema.
type Post = z.infer<typeof postSchema>;

export { postSchema, postsSchema };
export type { Post };
