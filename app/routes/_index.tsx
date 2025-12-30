/*
// :author Marcel 'elokrypt' Bx.
// :email  codex747.fromhell@keemail.me
// :date   12/30/2025, 7:03:01 PM
// :uuid   {0c312eca-d578-473f-b858-3222007ef60d}
*/
import { redirect } from "react-router";

export async function loader() {
    return redirect("/profile/posts/grid");
}
