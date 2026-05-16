import { NavLink } from "react-router-dom";

// Shared styling for active and inactive nav links.
const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: isActive ? "#0A0A0F" : "#94A3B8",
    background: isActive ? "#00FFB2" : "transparent",
    border: "1px solid #00FFB2",
    padding: "6px 12px",
    fontSize: "11px",
    letterSpacing: "2px",
    fontWeight: "bold",
    transition: "all 0.15s",
});

/**
 * Top navigation for the app.
 * Usage: Rendered by Layout to provide route links on every page.
 */
export default function NavBar() {
    return (
        <div
            style={{
                borderBottom: "1px solid #1E1E2E",
                padding: "12px 40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                flexWrap: "wrap",
                background: "#0A0A0F",
            }}
        >
            {/* Brand label and version */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                    style={{
                        fontSize: "10px",
                        letterSpacing: "3px",
                        color: "#00FFB2",
                        fontWeight: "bold",
                    }}
                >
                    STARTUP ROADMAP
                </div>
                <div style={{ fontSize: "10px", color: "#475569" }}>v1.0</div>
            </div>
            {/* Primary navigation links */}
            <nav
                aria-label="Primary"
                style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
            >
                <NavLink to="/roadmap" style={linkStyle}>
                    Roadmap
                </NavLink>
                <NavLink to="/risks" style={linkStyle}>
                    Risks
                </NavLink>
            </nav>
        </div>
    );
}
