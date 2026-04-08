import { createBrowserRouter } from "react-router-dom";
import { Root } from "./pages/Root";
import { LandingPage } from "./pages/LandingPage"; // New public page
import { Home } from "./pages/AccountHome";      // Your original logic
import { Quiz } from "./pages/Quiz";             // Financial profile quiz
import { PropertyDetail } from "./pages/PropertyDetail";
import { RiskAnalysis } from "./pages/RiskAnalysis";
import { SavingsTracker } from "./pages/SavingsTracker";
import { Auth } from "./pages/Auth";
import { PropertySearchPage } from "./pages/PropertySearchPage";
import { FinancialProfileQuiz } from "./pages/FinancialProfileQuiz";
import { RoundUpBuddy } from "./pages/RoundUpBuddy";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage}, // Now the first thing people see
      { path: "quiz", Component: Quiz},       // Financial profile quiz
      { path: "dashboard", Component: Home},  // Your "Account Home"
      { path: "property/:id", Component: PropertyDetail},
      { path: "risk-analysis", Component: RiskAnalysis},
      { path: "savings", Component: SavingsTracker},
      { path: "login", Component: Auth },
      { path: "property-search", Component: PropertySearchPage },
      { path: "fpq", Component: FinancialProfileQuiz },
      { path: "roundup", Component: RoundUpBuddy },
    ],
  },
]);