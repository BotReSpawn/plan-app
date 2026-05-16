/**
 * Phase button row.
 * Usage: Controls the active phase in RoadmapPage.
 */
export default function PhaseSelector({ phases, activePhase, onSelect }) {
    return (
        <div
            style={{
                padding: "24px 40px 0",
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
            }}
        >
            {/* Phase tabs */}
            {phases.map((phase, index) => (
                <button
                    key={phase.id}
                    onClick={() => onSelect(index)}
                    style={{
                        background: activePhase === index ? phase.color : "transparent",
                        color: activePhase === index ? "#0A0A0F" : phase.color,
                        border: `1px solid ${phase.color}`,
                        padding: "8px 16px",
                        fontSize: "11px",
                        fontFamily: "'Courier New', monospace",
                        fontWeight: "bold",
                        letterSpacing: "2px",
                        cursor: "pointer",
                        transition: "all 0.15s",
                    }}
                >
                    {phase.icon} {phase.label}
                </button>
            ))}
        </div>
    );
}
