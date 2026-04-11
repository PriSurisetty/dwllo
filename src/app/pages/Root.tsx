import { Outlet, Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { TrendingUp, PiggyBank, LogIn, Map as MapIcon } from "lucide-react";
import dwlloLogo from "../assets/dwllo-logo.png";

/* ─── HamburgerNav ─── */
function HamburgerNav({ dwlloLogo }: { dwlloLogo: string }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Properties", to: "/dashboard" },
    { label: "Risk Analysis", to: "/risk-analysis" },
    { label: "RoundUp Buddy", to: "/roundup" },
    { label: "Savings Tracker", to: "/savings" },
    { label: "Property Value", to: "/property-evaluation" },
    { label: "Log In", to: "/login" },
    { label: "Get Started", to: "/fpq" },
  ];

  return (
    <>
      {/* Slim top bar — only hamburger + logo */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 py-4"
        style={{
          background: "rgba(37, 150, 190, 0)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Hamburger button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col justify-center gap-[5px] p-1 mr-5 focus:outline-none"
          aria-label="Toggle menu"
        >
          <motion.span
            className="block h-[2px] w-6 rounded-full"
            style={{ background: "#1a2e3f" }}
            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.span
            className="block h-[2px] w-6 rounded-full"
            style={{ background: "#1a2e3f" }}
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block h-[2px] w-6 rounded-full"
            style={{ background: "#1a2e3f" }}
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
        </button>

        {/* Logo */}
        <Link to="/">
          <img
            src={dwlloLogo}
            alt="dwllo"
            className="h-12 select-none"
            style={{ filter: "brightness(0) saturate(100%) invert(15%) sepia(65%) saturate(1500%) hue-rotate(190deg)" }}
          />
        </Link>
      </nav>

      {/* Slide-out drawer */}
      <motion.div
        className="fixed top-0 left-0 z-40 h-full w-72 shadow-2xl flex flex-col pt-24 pb-10 px-8"
        style={{ background: "rgba(240,247,253,0.97)", backdropFilter: "blur(24px)" }}
        initial={{ x: "-100%" }}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
      >
        <p className="text-xs tracking-[0.28em] uppercase mb-8" style={{ color: "#7a9ab8" }}>Menu</p>
        <ul className="space-y-1 flex-1">
          {navLinks.map(({ label, to }, i) => (
            <motion.li key={label}
              initial={{ opacity: 0, x: -16 }}
              animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              transition={{ delay: open ? 0.06 * i + 0.1 : 0, duration: 0.3 }}
            >
              <Link
                to={to}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-light transition-all hover:translate-x-1"
                style={{
                  color: "#1a2e3f",
                  borderBottom: "1px solid rgba(90,143,187,0.10)",
                }}
              >
                {label}
              </Link>
            </motion.li>
          ))}
        </ul>
        <p className="text-xs font-light" style={{ color: "#7a9ab8" }}>© 2026 dwllo</p>
      </motion.div>

      {/* Backdrop */}
      {open && (
        <motion.div
          className="fixed inset-0 z-30"
          style={{ background: "rgba(26,46,63,0.25)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}

export function Root() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLandingPage = location.pathname === "/";
  const isFPQ = location.pathname === "/fpq";
  const isPropertyEvaluation = location.pathname === "/property-evaluation";
  const isSavings = location.pathname === "/savings";
  const isRiskAnalysis = location.pathname === "/risk-analysis";
  const isRoundUp = location.pathname === "/roundup";
  const isDashboard = location.pathname === "/dashboard";
  const isPropertyDetail = location.pathname.startsWith("/property/");
  const hideChrome = isLandingPage || isFPQ || isPropertyEvaluation || isSavings || isRiskAnalysis || isRoundUp || isDashboard || isPropertyDetail;

  return (
    <div className="min-h-screen bg-transparent">
      {/* ── NAV ── */}
      {!hideChrome && <HamburgerNav dwlloLogo={dwlloLogo} />}

      <main className="relative z-10" style={!hideChrome ? { paddingTop: "64px" } : {}}>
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