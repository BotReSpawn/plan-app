import { useState } from "react";
import { phases, risks } from "../data/roadmapData";
import RoadmapHeader from "../components/RoadmapHeader";
import VisionBlock from "../components/VisionBlock";
import PhaseSelector from "../components/PhaseSelector";
import PhaseDetails from "../components/PhaseDetails";
import RiskRegister from "../components/RiskRegister";
import Footer from "../components/Footer";

/**
 * Main roadmap page.
 * Usage: Routed at /roadmap in App.
 */
export default function RoadmapPage() {
    // Track current phase tab and expanded task group.
    const [activePhase, setActivePhase] = useState(0);
    const [expandedTask, setExpandedTask] = useState(null);

    // Resolve the active phase data for display.
    const phase = phases[activePhase];

    // Switch phase and reset expanded group.
    const handlePhaseSelect = (index) => {
        setActivePhase(index);
        setExpandedTask(null);
    };

    // Toggle a specific task group in the accordion.
    const handleToggleTask = (index) => {
        setExpandedTask(expandedTask === index ? null : index);
    };

    return (
        <>
            {/* Header and vision summary */}
            <RoadmapHeader />
            <VisionBlock />
            {/* Phase tabs and content */}
            <PhaseSelector
                phases={phases}
                activePhase={activePhase}
                onSelect={handlePhaseSelect}
            />
            <PhaseDetails
                phase={phase}
                expandedTask={expandedTask}
                onToggleTask={handleToggleTask}
            />
            {/* Embedded risk register and footer */}
            <RiskRegister risks={risks} />
            <Footer />
        </>
    );
}
