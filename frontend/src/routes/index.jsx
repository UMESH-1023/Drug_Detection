import { createBrowserRouter } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import DiseaseSearch from "../pages/DiseaseSearch";
import AnalysisDashboard from "../pages/AnalysisDashboard";
import DrugCandidates from "../pages/DrugCandidates";
import DrugDetails from "../pages/DrugDetails";
import AIResearchAssistant from "../pages/AIResearchAssistant";
import ResearchPapers from "../pages/ResearchPapers";
import Reports from "../pages/Reports";
import About from "../pages/About";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import AppLayout from "../components/layout/AppLayout";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/disease-search", element: <DiseaseSearch /> },
      { path: "/analysis-dashboard", element: <AnalysisDashboard /> },
      { path: "/drug-candidates", element: <DrugCandidates /> },
      { path: "/drug-details/:id", element: <DrugDetails /> },
      { path: "/assistant", element: <AIResearchAssistant /> },
      { path: "/papers", element: <ResearchPapers /> },
      { path: "/reports", element: <Reports /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
