import { useState } from "react";
import { Link } from "react-router-dom";
import { techPlanSections } from "../data/techPlanData";
import Footer from "../components/Footer";

/**
 * Phase 01 tech planning detail page.
 * Usage: Routed at /roadmap/tech-plan from Tech Planning task group.
 */
export default function TechPlanPage() {
    const [active, setActive] = useState("stack");
    const [expandedFeature, setExpandedFeature] = useState(null);

    const section = techPlanSections.find((s) => s.id === active);

    return (
        <div
            style={{
                fontFamily: "'Courier New', monospace",
                background: "#080B14",
                minHeight: "100vh",
                color: "#CBD5E1",
            }}
        >
            <style>{`
        * { box-sizing: border-box; }
        .tab-btn:hover { opacity: 0.8; }
        .card { transition: border-color 0.15s; }
        .card:hover { border-color: #1E293B !important; }
      `}</style>

            <div
                style={{
                    background: "#0B0F1A",
                    borderBottom: "1px solid #0F1E35",
                    padding: "16px 32px",
                }}
            >
                <Link
                    to="/roadmap"
                    style={{
                        fontSize: "11px",
                        color: "#00FFB2",
                        textDecoration: "none",
                        letterSpacing: "2px",
                        fontWeight: "bold",
                    }}
                >
                    ← BACK TO ROADMAP
                </Link>
            </div>

            <div
                style={{
                    background: "#0B0F1A",
                    borderBottom: "1px solid #0F1E35",
                    padding: "24px 32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px",
                }}
            >
                <div>
                    <div
                        style={{
                            fontSize: "22px",
                            fontWeight: 900,
                            color: "#F8FAFC",
                            letterSpacing: "-0.5px",
                        }}
                    >
                        PHASE 01 · TECH PLANNING
                    </div>
                    <div
                        style={{
                            fontSize: "11px",
                            color: "#475569",
                            marginTop: "3px",
                            letterSpacing: "2px",
                        }}
                    >
                        GAMING COMMUNITY PLATFORM · $0/MONTH BUILD
                    </div>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <div
                        style={{
                            background: "#0F2A1A",
                            border: "1px solid #166534",
                            color: "#4ADE80",
                            padding: "4px 12px",
                            fontSize: "11px",
                            letterSpacing: "1px",
                        }}
                    >
                        ✓ BUDGET: $0/MO
                    </div>
                    <div
                        style={{
                            background: "#0F1E35",
                            border: "1px solid #1E3A5F",
                            color: "#38BDF8",
                            padding: "4px 12px",
                            fontSize: "11px",
                            letterSpacing: "1px",
                        }}
                    >
                        NEXT.JS + SUPABASE + VERCEL
                    </div>
                </div>
            </div>

            <div
                style={{
                    display: "flex",
                    borderBottom: "1px solid #0F1E35",
                    background: "#0B0F1A",
                    overflowX: "auto",
                }}
            >
                {techPlanSections.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        className="tab-btn"
                        onClick={() => {
                            setActive(s.id);
                            setExpandedFeature(null);
                        }}
                        style={{
                            background: active === s.id ? "#0F1623" : "transparent",
                            border: "none",
                            borderBottom:
                                active === s.id
                                    ? `2px solid ${s.accent}`
                                    : "2px solid transparent",
                            color: active === s.id ? s.accent : "#475569",
                            padding: "14px 22px",
                            fontSize: "11px",
                            fontFamily: "'Courier New', monospace",
                            fontWeight: "bold",
                            letterSpacing: "2px",
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                            transition: "all 0.15s",
                        }}
                    >
                        {s.icon} {s.label}
                    </button>
                ))}
            </div>

            <div style={{ padding: "28px 32px", maxWidth: "960px" }}>
                <div style={{ marginBottom: "22px" }}>
                    <h2
                        style={{
                            fontSize: "24px",
                            fontWeight: 900,
                            color: "#F1F5F9",
                            margin: "0 0 6px",
                        }}
                    >
                        {section.title}
                    </h2>
                    <div style={{ width: "36px", height: "2px", background: section.accent }} />
                </div>

                {section.id === "stack" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {section.content.map((item, i) => (
                            <div
                                key={i}
                                className="card"
                                style={{
                                    background: "#0D1220",
                                    border: "1px solid #0F1E35",
                                    padding: "16px 20px",
                                    display: "grid",
                                    gridTemplateColumns: "110px 1fr",
                                    gap: "16px",
                                }}
                            >
                                <div>
                                    <div
                                        style={{
                                            fontSize: "9px",
                                            letterSpacing: "2px",
                                            color: "#475569",
                                            marginBottom: "4px",
                                        }}
                                    >
                                        LAYER
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "12px",
                                            color: section.accent,
                                            fontWeight: "bold",
                                        }}
                                    >
                                        {item.layer}
                                    </div>
                                </div>
                                <div>
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "10px",
                                            marginBottom: "6px",
                                            flexWrap: "wrap",
                                        }}
                                    >
                                        <span
                                            style={{
                                                fontWeight: "bold",
                                                color: "#F1F5F9",
                                                fontSize: "14px",
                                            }}
                                        >
                                            {item.tool}
                                        </span>
                                        <span
                                            style={{
                                                background: "#0F2A1A",
                                                color: "#4ADE80",
                                                border: "1px solid #166534",
                                                padding: "1px 8px",
                                                fontSize: "10px",
                                                letterSpacing: "1px",
                                            }}
                                        >
                                            FREE
                                        </span>
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "12px",
                                            color: "#64748B",
                                            lineHeight: 1.6,
                                            marginBottom: "8px",
                                        }}
                                    >
                                        {item.why}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "11px",
                                            color: "#475569",
                                            background: "#060910",
                                            padding: "6px 10px",
                                            borderLeft: `2px solid ${section.accent}50`,
                                        }}
                                    >
                                        💚 {item.free}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {section.id === "features" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                        {section.content.map((group, gi) => (
                            <div key={gi}>
                                <div
                                    style={{
                                        fontSize: "10px",
                                        letterSpacing: "3px",
                                        fontWeight: "bold",
                                        color:
                                            gi === 0
                                                ? "#F87171"
                                                : gi === 1
                                                  ? section.accent
                                                  : "#64748B",
                                        marginBottom: "10px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px",
                                    }}
                                >
                                    <span>{group.priority}</span>
                                    <div
                                        style={{
                                            flex: 1,
                                            height: "1px",
                                            background: "#0F1E35",
                                        }}
                                    />
                                </div>
                                <div
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "6px",
                                    }}
                                >
                                    {group.features.map((f, fi) => {
                                        const key = `${gi}-${fi}`;
                                        return (
                                            <div
                                                key={fi}
                                                className="card"
                                                onClick={() =>
                                                    setExpandedFeature(
                                                        expandedFeature === key ? null : key
                                                    )
                                                }
                                                style={{
                                                    background: "#0D1220",
                                                    border: "1px solid #0F1E35",
                                                    cursor: "pointer",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        padding: "12px 16px",
                                                        display: "flex",
                                                        justifyContent: "space-between",
                                                        alignItems: "center",
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: "10px",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                width: "6px",
                                                                height: "6px",
                                                                borderRadius: "50%",
                                                                background: section.accent,
                                                                flexShrink: 0,
                                                            }}
                                                        />
                                                        <span
                                                            style={{
                                                                fontSize: "13px",
                                                                fontWeight: "bold",
                                                                color: "#E2E8F0",
                                                            }}
                                                        >
                                                            {f.name}
                                                        </span>
                                                    </div>
                                                    <span
                                                        style={{
                                                            color: section.accent,
                                                            fontSize: "16px",
                                                            fontWeight: "bold",
                                                        }}
                                                    >
                                                        {expandedFeature === key ? "−" : "+"}
                                                    </span>
                                                </div>
                                                {expandedFeature === key && (
                                                    <div
                                                        style={{
                                                            padding: "12px 16px 14px 32px",
                                                            fontSize: "12px",
                                                            color: "#64748B",
                                                            lineHeight: 1.7,
                                                            borderTop: `1px solid ${section.accent}15`,
                                                        }}
                                                    >
                                                        {f.desc}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {section.id === "social" && (
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                            gap: "10px",
                        }}
                    >
                        {section.content.map((item, i) => (
                            <div
                                key={i}
                                className="card"
                                style={{
                                    background: "#0D1220",
                                    border: "1px solid #0F1E35",
                                    padding: "16px 18px",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "flex-start",
                                        marginBottom: "10px",
                                    }}
                                >
                                    <span
                                        style={{
                                            fontWeight: "bold",
                                            color: "#F1F5F9",
                                            fontSize: "14px",
                                        }}
                                    >
                                        {item.platform}
                                    </span>
                                    <span
                                        style={{
                                            background: "#0F2A1A",
                                            color: "#4ADE80",
                                            border: "1px solid #166534",
                                            padding: "1px 8px",
                                            fontSize: "10px",
                                        }}
                                    >
                                        FREE
                                    </span>
                                </div>
                                <div
                                    style={{
                                        fontSize: "12px",
                                        color: "#64748B",
                                        lineHeight: 1.6,
                                        marginBottom: "10px",
                                    }}
                                >
                                    {item.how}
                                </div>
                                <div
                                    style={{
                                        fontSize: "11px",
                                        color: section.accent,
                                        background: `${section.accent}10`,
                                        padding: "6px 10px",
                                        borderLeft: `2px solid ${section.accent}`,
                                        fontWeight: "bold",
                                    }}
                                >
                                    ⟶ {item.trigger}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {section.id === "schema" && (
                    <div
                        style={{
                            background: "#060910",
                            border: "1px solid #0F1E35",
                            borderLeft: `3px solid ${section.accent}`,
                            padding: "20px 24px",
                            overflowX: "auto",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                marginBottom: "16px",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: "8px",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "10px",
                                    letterSpacing: "3px",
                                    color: section.accent,
                                }}
                            >
                                SUPABASE / POSTGRES
                            </div>
                            <div
                                style={{
                                    background: "#0F2A1A",
                                    color: "#4ADE80",
                                    border: "1px solid #166534",
                                    padding: "2px 10px",
                                    fontSize: "10px",
                                }}
                            >
                                RUN IN SUPABASE SQL EDITOR
                            </div>
                        </div>
                        <pre
                            style={{
                                fontSize: "12px",
                                lineHeight: 1.8,
                                color: "#94A3B8",
                                margin: 0,
                                whiteSpace: "pre",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            {section.content.split("\n").map((line, i) => {
                                const color = line.trim().startsWith("--")
                                    ? "#475569"
                                    : /\b(create|table|primary|key|references|check|default|unique|not null)\b/i.test(
                                          line
                                      )
                                      ? "#38BDF8"
                                      : /\b(uuid|text|int|timestamptz|jsonb|numeric|bool|serial)\b/i.test(
                                            line
                                        )
                                        ? "#F472B6"
                                        : "#94A3B8";
                                return (
                                    <span key={i} style={{ color, display: "block" }}>
                                        {line}
                                    </span>
                                );
                            })}
                        </pre>
                    </div>
                )}

                {section.id === "timeline" && (
                    <div style={{ position: "relative" }}>
                        <div
                            style={{
                                position: "absolute",
                                left: "53px",
                                top: "20px",
                                bottom: "20px",
                                width: "1px",
                                background: "#0F1E35",
                            }}
                        />
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "6px",
                            }}
                        >
                            {section.content.map((item, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: "flex",
                                        gap: "16px",
                                        alignItems: "flex-start",
                                    }}
                                >
                                    <div
                                        style={{
                                            width: "66px",
                                            flexShrink: 0,
                                            textAlign: "right",
                                            fontSize: "10px",
                                            fontWeight: "bold",
                                            color: section.accent,
                                            letterSpacing: "1px",
                                            paddingTop: "13px",
                                        }}
                                    >
                                        WK {i + 1}
                                    </div>
                                    <div
                                        style={{
                                            width: "10px",
                                            height: "10px",
                                            borderRadius: "50%",
                                            background: section.accent,
                                            flexShrink: 0,
                                            marginTop: "14px",
                                            boxShadow: `0 0 8px ${section.accent}60`,
                                        }}
                                    />
                                    <div
                                        style={{
                                            flex: 1,
                                            background: "#0D1220",
                                            border: "1px solid #0F1E35",
                                            padding: "10px 14px",
                                            fontSize: "12px",
                                            color: "#94A3B8",
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        <strong style={{ color: "#E2E8F0" }}>
                                            {item.week}:
                                        </strong>{" "}
                                        {item.task}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div
                            style={{
                                marginTop: "20px",
                                background: "#0D1220",
                                border: `1px solid ${section.accent}30`,
                                padding: "14px 18px",
                                fontSize: "12px",
                                color: "#64748B",
                                lineHeight: 1.6,
                                borderLeft: `3px solid ${section.accent}`,
                            }}
                        >
                            <strong style={{ color: section.accent }}>
                                8 weeks to private beta.
                            </strong>{" "}
                            Then open to your first 100 community members and kick off Phase 3 —
                            seeding content and growing socials.
                        </div>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
}
