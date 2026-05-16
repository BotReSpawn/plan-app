import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

/**
 * Shared page chrome and outlet host.
 * Usage: Wraps all routes and renders NavBar + route content.
 */
export default function Layout() {
    return (
        <div
            style={{
                fontFamily: "'Courier New', monospace",
                background: "#0A0A0F",
                minHeight: "100vh",
                color: "#E2E8F0",
                padding: "0",
            }}
        >
            {/* Persistent top navigation */}
            <NavBar />
            {/* Render the active route */}
            <Outlet />
        </div>
    );
}
