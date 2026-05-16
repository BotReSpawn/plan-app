import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import RoadmapPage from "./pages/RoadmapPage";
import RisksPage from "./pages/RisksPage";
import TechPlanPage from "./pages/TechPlanPage";

/**
 * App router shell.
 * Usage: Mounted by index.js to provide the /roadmap and /risks routes.
 */
function App() {
    return (
        <BrowserRouter>
            {/* Route map for primary pages and fallback */}
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Navigate to="/roadmap" replace />} />
                    <Route path="roadmap" element={<RoadmapPage />} />
                    <Route path="roadmap/tech-plan" element={<TechPlanPage />} />
                    <Route path="risks" element={<RisksPage />} />
                    <Route path="*" element={<Navigate to="/roadmap" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
