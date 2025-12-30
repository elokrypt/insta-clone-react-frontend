/*
// :author Marcel 'elokrypt' Bx.
// :email  codex747.fromhell@keemail.me
// :date   12/30/2025, 7:03:21 PM
// :uuid   {dd86d457-aebe-4bb8-87db-88ed156a2a54}
*/
import { NavLink, Outlet } from "react-router";

export default function ProfileLayout() {
    const activeLinkStyle = {
        borderBottom: "2px solid black",
        fontWeight: "bold",
    };

    return (
        <div>
            <div className="flex justify-center items-center border-b mb-4">
                <NavLink
                    to="/profile/posts/grid"
                    className="flex-1 text-center p-4"
                    style={({ isActive }) =>
                        isActive ? activeLinkStyle : undefined
                    }
                >
                    Posts
                </NavLink>
                <NavLink
                    to="/profile/reels/grid"
                    className="flex-1 text-center p-4"
                    style={({ isActive }) =>
                        isActive ? activeLinkStyle : undefined
                    }
                >
                    Reels
                </NavLink>
            </div>
            <main>
                <Outlet />
            </main>
        </div>
    );
}
