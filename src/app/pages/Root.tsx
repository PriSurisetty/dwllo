import { Outlet, Link, NavLink, useLocation } from "react-router-dom";
import { Home, TrendingUp, PiggyBank, User, LogIn, Map as MapIcon } from "lucide-react";
import { Button } from "../components/ui/button";

export function Root() {
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  // FIX: Helper function moved OUTSIDE of the return statement
  const getNavClass = (isActive: boolean, forceInactive: boolean = false) => `
    px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 text-sm font-medium
    ${isActive && !forceInactive 
      ? "bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]" 
      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent"}
  `;

  return (
    <div className="min-h-screen bg-[#0a1128] text-slate-200 font-sans">
      
      {/* Header: Glassmorphism effect */}
      <header className="bg-[#0a1128]/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)] group-hover:shadow-[0_0_20px_rgba(37,99,235,0.6)] transition-all">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Budget<span className="text-blue-500">Buddy</span>
              </span>
            </Link>

            {/* Navigation Menu */}
            <nav className="flex gap-2 items-center">
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => getNavClass(isActive, isLandingPage)}
              >
                <MapIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Properties</span>
              </NavLink>

              <NavLink 
                to="/risk-analysis" 
                className={({ isActive }) => getNavClass(isActive)}
              >
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Risk Analysis</span>
              </NavLink>

              <NavLink 
                to="/savings" 
                className={({ isActive }) => getNavClass(isActive)}
              >
                <PiggyBank className="w-4 h-4" />
                <span className="hidden sm:inline">Savings Tracker</span>
              </NavLink>

              {/* Profile / Login Section */}
              <div className="ml-4 pl-4 border-l border-slate-800 flex items-center gap-4">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="hidden md:flex gap-2 text-slate-400 hover:text-white hover:bg-slate-800">
                    <LogIn className="w-4 h-4" /> Log In
                  </Button>
                </Link>
                
                <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center border border-slate-700 shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-pointer hover:border-blue-500 transition-all overflow-hidden group">
                  <User className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                </div>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#070b19] border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 text-sm tracking-wide">
            © 2026 BudgetBuddy. <span className="text-slate-700 mx-2">|</span> Built for the future of real estate.
          </p>
        </div>
      </footer>
    </div>
  );
}