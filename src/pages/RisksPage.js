import { risks } from "../data/roadmapData";
import RiskRegister from "../components/RiskRegister";
import Footer from "../components/Footer";

/**
 * Risks-only view.
 * Usage: Routed at /risks in App.
 */
export default function RisksPage() {
    return (
        <>
            <div style={{ padding: "24px 40px" }}>
                <div style={{ marginBottom: "16px" }}>
                    {/* Page title and intro */}
                    <div
                        style={{
                            fontSize: "10px",
                            letterSpacing: "3px",
                            color: "#FF6B35",
                            marginBottom: "8px",
                        }}
                    >
                        RISK REGISTER
                    </div>
                    <h2
                        style={{
                            fontSize: "28px",
                            fontWeight: "900",
                            margin: "0 0 8px",
                            color: "#FFFFFF",
                        }}
                    >
                        Risks & Mitigations
                    </h2>
                    <p
                        style={{
                            color: "#64748B",
                            fontSize: "13px",
                            margin: 0,
                            maxWidth: "520px",
                        }}
                    >
                        Potential blockers to the roadmap and how we plan to handle them.
                    </p>
                </div>
                {/* Risk grid without its own header */}
                <RiskRegister
                    risks={risks}
                    title={null}
                    showTopBorder={false}
                    padding="0"
                />
            </div>
            {/* Shared footer */}
            <Footer />
        </>
    );
}
