/**
 * Risk register grid.
 * Usage: Rendered on both RoadmapPage and RisksPage.
 */
export default function RiskRegister({
    risks,
    title = "⚠ RISK REGISTER",
    accentColor = "#FF6B35",
    showTopBorder = true,
    padding = "0 40px 24px",
}) {
    return (
        <div style={{ padding }}>
            <div
                style={{
                    borderTop: showTopBorder ? "1px solid #1E1E2E" : "none",
                    paddingTop: showTopBorder ? "24px" : "0",
                }}
            >
                {/* Optional section header */}
                {title && (
                    <div
                        style={{
                            fontSize: "10px",
                            letterSpacing: "3px",
                            color: accentColor,
                            marginBottom: "16px",
                        }}
                    >
                        {title}
                    </div>
                )}
                {/* Risk cards */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "10px",
                    }}
                >
                    {risks.map((riskItem) => (
                        <div
                            key={riskItem.label}
                            style={{
                                background: "#111118",
                                border: "1px solid #1E1E2E",
                                borderTop: `2px solid ${accentColor}40`,
                                padding: "14px 16px",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "11px",
                                    fontWeight: "bold",
                                    color: "#FFFFFF",
                                    marginBottom: "6px",
                                    letterSpacing: "1px",
                                }}
                            >
                                {riskItem.label}
                            </div>
                            <div
                                style={{
                                    fontSize: "11px",
                                    color: "#EF4444",
                                    marginBottom: "8px",
                                }}
                            >
                                ✕ {riskItem.risk}
                            </div>
                            <div style={{ fontSize: "11px", color: "#4ADE80" }}>
                                ✓ {riskItem.fix}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
