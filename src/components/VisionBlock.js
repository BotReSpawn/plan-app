// Mission, target user, and timeline copy shown below the header.
const visionItems = [
    {
        label: "MISSION",
        value:
            "A gamer-owned hub where every voice gets heard — and every post reaches the whole internet.",
    },
    {
        label: "TARGET USER",
        value:
            "Passionate gamers aged 16–34 who want to write, review, and connect with their community.",
    },
    {
        label: "TIMELINE",
        value: "12 months to first revenue · 4 phases · MVP in Month 5",
    },
];

/**
 * Vision summary grid.
 * Usage: Displayed under the RoadmapHeader on RoadmapPage.
 */
export default function VisionBlock() {
    return (
        <div style={{ padding: "24px 40px", borderBottom: "1px solid #1E1E2E" }}>
            <div
                style={{
                    background: "#111118",
                    border: "1px solid #1E1E2E",
                    borderLeft: "3px solid #00FFB2",
                    padding: "16px 20px",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "16px",
                }}
            >
                {/* Summary cards */}
                {visionItems.map((item) => (
                    <div key={item.label}>
                        <div
                            style={{
                                fontSize: "9px",
                                letterSpacing: "3px",
                                color: "#00FFB2",
                                marginBottom: "6px",
                            }}
                        >
                            {item.label}
                        </div>
                        <div style={{ fontSize: "12px", color: "#94A3B8", lineHeight: 1.6 }}>
                            {item.value}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
