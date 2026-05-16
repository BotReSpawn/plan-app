/**
 * Roadmap hero header.
 * Usage: Rendered at the top of RoadmapPage.
 */
export default function RoadmapHeader() {
    return (
        <div
            style={{
                borderBottom: "1px solid #1E1E2E",
                padding: "32px 40px 24px",
                background: "linear-gradient(180deg, #0D0D1A 0%, #0A0A0F 100%)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Decorative gradient backdrop */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage:
                        "radial-gradient(circle at 20% 50%, rgba(0,255,178,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(168,85,247,0.05) 0%, transparent 50%)",
                    pointerEvents: "none",
                }}
            />
            {/* Title and subtitle content */}
            <div style={{ position: "relative" }}>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "8px",
                    }}
                >
                    <div
                        style={{
                            background: "#00FFB2",
                            color: "#0A0A0F",
                            padding: "2px 10px",
                            fontSize: "10px",
                            fontWeight: "bold",
                            letterSpacing: "3px",
                        }}
                    >
                        INTERNAL ROADMAP
                    </div>
                    <div
                        style={{
                            color: "#4A5568",
                            fontSize: "11px",
                            letterSpacing: "2px",
                        }}
                    >
                        v1.0 — CONFIDENTIAL
                    </div>
                </div>
                <h1
                    style={{
                        fontSize: "clamp(24px, 4vw, 42px)",
                        fontWeight: "900",
                        color: "#FFFFFF",
                        margin: "0 0 8px",
                        letterSpacing: "-1px",
                        lineHeight: 1.1,
                    }}
                >
                    GAMING COMMUNITY
                    <br />
                    <span style={{ color: "#00FFB2" }}>PLATFORM</span> STARTUP PLAN
                </h1>
                <p
                    style={{
                        color: "#64748B",
                        fontSize: "13px",
                        margin: 0,
                        letterSpacing: "1px",
                    }}
                >
                    Blogging · Reviews · Multi-Platform Social Distribution · Community
                </p>
            </div>
        </div>
    );
}
