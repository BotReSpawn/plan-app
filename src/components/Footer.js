/**
 * App footer.
 * Usage: Displayed at the bottom of RoadmapPage and RisksPage.
 */
export default function Footer() {
    return (
        <div
            style={{
                borderTop: "1px solid #1E1E2E",
                padding: "16px 40px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
            }}
        >
            {/* Left side label */}
            <div style={{ fontSize: "10px", color: "#334155", letterSpacing: "2px" }}>
                GAMING COMMUNITY PLATFORM · INTERNAL USE ONLY
            </div>
            {/* Right side label */}
            <div style={{ fontSize: "10px", color: "#334155", letterSpacing: "2px" }}>
                12-MONTH ROADMAP · 4 PHASES
            </div>
        </div>
    );
}
