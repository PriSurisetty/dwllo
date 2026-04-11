import { createBrowserRouter } from "react-router-dom";
import { Root } from "./pages/Root";
import { LandingPage } from "./pages/LandingPage";
import { NewUserLandingPage } from "./pages/NewUserLandingPage";
import { Home } from "./pages/AccountHome";
import { Quiz } from "./pages/Quiz";
import { PropertyDetail } from "./pages/PropertyDetail";
import { RiskAnalysis } from "./pages/RiskAnalysis";
import { SavingsTracker } from "./pages/SavingsTracker";
import { Auth } from "./pages/Auth";
import { PropertySearchPage } from "./pages/PropertySearchPage";
import { FinancialProfileQuiz } from "./pages/FinancialProfileQuiz";
import { RoundUpBuddy } from "./pages/RoundUpBuddy";
import { PropertyEvaluation } from "./pages/PropertyEvaluation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "quiz", Component: Quiz },
      { path: "dashboard", Component: Home },
      { path: "property/:id", Component: PropertyDetail },
      { path: "risk-analysis", Component: RiskAnalysis },
      { path: "savings", Component: SavingsTracker },
      { path: "login", Component: Auth },
      { path: "property-search", Component: PropertySearchPage },
      { path: "fpq", Component: FinancialProfileQuiz },
      { path: "roundup", Component: RoundUpBuddy },
      { path: "property-evaluation", Component: PropertyEvaluation },
    ],
  },
]);