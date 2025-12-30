/*
// :author Marcel 'elokrypt' Bx.
// :email  codex747.fromhell@keemail.me
// :date   12/30/2025, 7:01:05 PM
// :uuid   {d614ed3a-f779-4413-b852-205f0f592d3c}
*/
import { z } from "zod";

const reelSchema = z.object({
    id: z.number(),
    video_url: z.string().url(),
    thumbnail_url: z.string().url(),
    caption: z.string().optional(),
    views: z.number().int().min(0),
    created_at: z.string(),
});

const reelsSchema = z.array(reelSchema);

type Reel = z.infer<typeof reelSchema>;

export { reelSchema, reelsSchema };
export type { Reel };
