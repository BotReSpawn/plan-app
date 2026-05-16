import { Link } from "react-router-dom";

/**
 * Accordion group for tasks within a phase.
 * Usage: Rendered by PhaseDetails for each task category.
 */
export default function TaskGroup({
    taskGroup,
    isExpanded,
    onToggle,
    accentColor,
}) {
    return (
        <div
            style={{
                background: "#111118",
                border: "1px solid #1E1E2E",
                overflow: "hidden",
            }}
        >
            {/* Category header and toggle */}
            <button
                onClick={onToggle}
                style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    padding: "14px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    color: "#E2E8F0",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                        style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: accentColor,
                            flexShrink: 0,
                        }}
                    />
                    <span
                        style={{
                            fontSize: "12px",
                            fontWeight: "bold",
                            letterSpacing: "2px",
                            fontFamily: "'Courier New', monospace",
                            color: "#FFFFFF",
                        }}
                    >
                        {taskGroup.category.toUpperCase()}
                    </span>
                    <span
                        style={{
                            fontSize: "10px",
                            color: accentColor,
                            background: `${accentColor}15`,
                            padding: "2px 8px",
                        }}
                    >
                        {taskGroup.items.length} tasks
                    </span>
                </div>
                <span style={{ color: accentColor, fontSize: "18px" }}>
                    {isExpanded ? "−" : "+"}
                </span>
            </button>
            {/* Expanded task list */}
            {isExpanded && (
                <div
                    style={{
                        borderTop: `1px solid ${accentColor}20`,
                        padding: "4px 0 12px",
                    }}
                >
                    {taskGroup.detailRoute && (
                        <div
                            style={{
                                padding: "12px 20px",
                                borderBottom: "1px solid #1E1E2E",
                            }}
                        >
                            <Link
                                to={taskGroup.detailRoute}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                    letterSpacing: "1px",
                                    color: accentColor,
                                    textDecoration: "none",
                                    fontFamily: "'Courier New', monospace",
                                    border: `1px solid ${accentColor}50`,
                                    background: `${accentColor}10`,
                                    padding: "8px 14px",
                                }}
                            >
                                {taskGroup.detailLabel || "View detailed plan →"}
                            </Link>
                        </div>
                    )}
                    {taskGroup.items.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                padding: "10px 20px 10px 44px",
                                fontSize: "13px",
                                color: "#94A3B8",
                                lineHeight: 1.5,
                                borderBottom:
                                    index < taskGroup.items.length - 1
                                        ? "1px solid #1E1E2E"
                                        : "none",
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "10px",
                            }}
                        >
                            <span
                                style={{
                                    color: accentColor,
                                    flexShrink: 0,
                                    marginTop: "2px",
                                }}
                            >
                                ›
                            </span>
                            {item}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
