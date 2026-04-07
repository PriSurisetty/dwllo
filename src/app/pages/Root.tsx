import { Outlet, Link, NavLink, useLocation } from "react-router-dom";
import { Home, TrendingUp, PiggyBank, User, LogIn, Map as MapIcon } from "lucide-react";
import { Button } from "../components/ui/button";

export function Root() {
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {!isLandingPage && (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo - Always links to Landing Page */}
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-semibold text-gray-900">
                  Budget<span className="text-blue-600">Buddy</span>
                </span>
              </Link>

              {/* Navigation Menu */}
              <nav className="flex gap-1 items-center">
                {/* Properties Button - Highlighted ONLY if on /properties */}
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg transition-colors ${
                      isActive && !isLandingPage
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-600 hover:bg-gray-100"
                    }`
                  }
                >
                  <div className="flex items-center gap-2">
                    <MapIcon className="w-4 h-4" />
                    <span>Properties</span>
                  </div>
                </NavLink>

                {/* Risk Analysis Button */}
                <NavLink
                  to="/risk-analysis"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg transition-colors ${
                      isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-100"
                    }`
                  }
                >
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>Risk Analysis</span>
                  </div>
                </NavLink>

                {/* Savings Tracker Button */}
                <NavLink
                  to="/savings"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg transition-colors ${
                      isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-100"
                    }`
                  }
                >
                  <div className="flex items-center gap-2">
                    <PiggyBank className="w-4 h-4" />
                    <span>Savings Tracker</span>
                  </div>
                </NavLink>

                {/* Profile Icon / Login Section */}
                <div className="ml-4 pl-4 border-l border-gray-200 flex items-center gap-3">
                  <Link to="/login">
                    <Button variant="ghost" size="sm" className="hidden md:flex gap-2 text-gray-600">
                      <LogIn className="w-4 h-4" /> Log In
                    </Button>
                  </Link>
                  <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center border-2 border-white shadow-sm cursor-pointer hover:bg-blue-200 transition-colors">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      {!isLandingPage && (
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-500 text-sm">
            <p>© 2026 BudgetBuddy. All rights reserved.</p>
          </div>
        </footer>
      )}
    </div>
  );
}