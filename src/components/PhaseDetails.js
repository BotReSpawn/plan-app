import TaskGroup from "./TaskGroup";

/**
 * Active phase details view.
 * Usage: Shows the selected phase summary and its task groups.
 */
export default function PhaseDetails({ phase, expandedTask, onToggleTask }) {
    return (
        <div style={{ padding: "24px 40px" }}>
            {/* Phase headline and focus badge */}
            <div
                style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginBottom: "20px",
                    paddingBottom: "20px",
                    borderBottom: `1px solid ${phase.color}33`,
                }}
            >
                <div>
                    <div
                        style={{
                            fontSize: "11px",
                            letterSpacing: "3px",
                            color: phase.color,
                            marginBottom: "4px",
                        }}
                    >
                        {phase.label} · {phase.duration}
                    </div>
                    <h2
                        style={{
                            fontSize: "28px",
                            fontWeight: "900",
                            margin: "0 0 8px",
                            color: "#FFFFFF",
                        }}
                    >
                        {phase.title}
                    </h2>
                    <p
                        style={{
                            color: "#64748B",
                            fontSize: "13px",
                            margin: 0,
                            maxWidth: "500px",
                        }}
                    >
                        {phase.goal}
                    </p>
                </div>
                <div
                    style={{
                        background: `${phase.color}15`,
                        border: `1px solid ${phase.color}40`,
                        padding: "12px 20px",
                        textAlign: "center",
                        minWidth: "100px",
                    }}
                >
                    <div style={{ fontSize: "32px" }}>{phase.icon}</div>
                    <div
                        style={{
                            fontSize: "10px",
                            color: phase.color,
                            letterSpacing: "2px",
                            marginTop: "4px",
                        }}
                    >
                        FOCUS
                    </div>
                </div>
            </div>

            {/* Task categories */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {phase.tasks.map((taskGroup, index) => (
                    <TaskGroup
                        key={`${phase.id}-${taskGroup.category}`}
                        taskGroup={taskGroup}
                        isExpanded={expandedTask === index}
                        onToggle={() => onToggleTask(index)}
                        accentColor={phase.color}
                    />
                ))}
            </div>
        </div>
    );
}
