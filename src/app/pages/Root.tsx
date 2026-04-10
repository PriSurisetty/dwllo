import { Outlet, Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { TrendingUp, PiggyBank, LogIn, Map as MapIcon } from "lucide-react";
import dwlloLogo from "../assets/dwllo-logo.png";

export function Root() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLandingPage = location.pathname === "/";
  const isFPQ = location.pathname === "/fpq";
  const hideChrome = isLandingPage || isFPQ;

  return (
    <div className="min-h-screen bg-gray-50">
      {!hideChrome && (
        <header style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(255,255,255,0.55)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(200,220,240,0.5)",
          boxShadow: "0 2px 24px rgba(30,70,120,0.07)",
        }}>
          <div style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "64px",
          }}>
            <img
              src={dwlloLogo}
              alt="dwllo"
              onClick={() => navigate("/")}
              style={{
                height: "36px",
                filter: "brightness(0) saturate(100%) invert(14%) sepia(30%) saturate(800%) hue-rotate(185deg)",
                cursor: "pointer",
                opacity: 0.9,
              }}
            />
            <nav style={{ display: "flex", alignItems: "center", gap: "0.2rem" }}>
              {[
                { to: "/dashboard", icon: <MapIcon size={15} />, label: "Properties" },
                { to: "/risk-analysis", icon: <TrendingUp size={15} />, label: "Risk Analysis" },
                { to: "/savings", icon: <PiggyBank size={15} />, label: "Savings Tracker" },
              ].map(({ to, icon, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  style={({ isActive }) => ({
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.45rem 0.9rem",
                    borderRadius: "8px",
                    fontSize: "0.85rem",
                    fontWeight: 400,
                    letterSpacing: "0.02em",
                    textDecoration: "none",
                    transition: "all 0.15s",
                    color: isActive ? "#1a3a5c" : "#4a6a88",
                    background: isActive ? "rgba(90,143,187,0.12)" : "transparent",
                    border: isActive ? "1px solid rgba(90,143,187,0.2)" : "1px solid transparent",
                  })}
                >
                  {icon}{label}
                </NavLink>
              ))}
              <div style={{ width: "1px", height: "20px", background: "rgba(100,150,200,0.25)", margin: "0 0.5rem" }} />
              <Link
                to="/login"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.45rem 1rem",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: 400,
                  color: "#1a3a5c",
                  textDecoration: "none",
                  background: "rgba(90,143,187,0.1)",
                  border: "1px solid rgba(90,143,187,0.2)",
                  transition: "all 0.15s",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(90,143,187,0.18)")}
                onMouseLeave={e => (e.currentTarget.style.background = "rgba(90,143,187,0.1)")}
              >
                <LogIn size={14} /> Log In
              </Link>
            </nav>
          </div>
        </header>
      )}

      <main className="relative z-10">
        <Outlet />
      </main>

      {!hideChrome && (
        <footer style={{
          background: "#0a1624",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          marginTop: "4rem",
          padding: "1.5rem 2rem",
          textAlign: "center",
          color: "#3a5878",
          fontSize: "0.75rem",
        }}>
          <p>© 2026 dwllo. All rights reserved.</p>
        </footer>
      )}
    </div>
  );
}