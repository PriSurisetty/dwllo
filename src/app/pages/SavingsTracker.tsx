import { useState, useRef, type CSSProperties } from "react";
import { PiggyBank, TrendingUp, Target, Link as LinkIcon, RefreshCw, Facebook, Twitter, Instagram, Linkedin, Menu, X } from "lucide-react";
import Lottie from "lottie-react";
import onlinePaymentAnimation from "../../assets/Online_Payment.json";
import { Button } from "../components/ui/button";
import dwlloLogo from "../assets/dwllo-logo.png";
import { useNavigate } from "react-router-dom";

interface BankAccount {
  id: string;
  name: string;
  type: string;
  balance: number;
  lastSynced: string;
}

export function SavingsTracker() {
  const navigate = useNavigate();
  const lottieRef = useRef<any>(null);
  const [isPlaidConnected, setIsPlaidConnected] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Total Saved: pulled from Plaid or stays 0
  const [totalSaved, setTotalSaved] = useState(0);

  // Total Target: user-editable inline, defaults to 0
  const [targetInput, setTargetInput] = useState("");
  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const totalTarget = parseFloat(targetInput) || 0;

  const progressPct = totalTarget > 0 ? Math.min(Math.round((totalSaved / totalTarget) * 100), 100) : 0;

  const [bankAccounts] = useState<BankAccount[]>([
    { id: "1", name: "Chase Checking", type: "checking", balance: 12500, lastSynced: new Date().toISOString() },
    { id: "2", name: "Ally Savings", type: "savings", balance: 72500, lastSynced: new Date().toISOString() },
  ]);
  const totalBankBalance = bankAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  const handlePlaidConnect = () => {
    alert(
      "Plaid integration would open here. In production, this would:\n\n" +
      "1. Open Plaid Link modal\n2. User selects their bank\n3. Authenticates securely\n" +
      "4. Returns access token\n5. Backend exchanges token and fetches account data\n6. Saves to Supabase database"
    );
    setIsPlaidConnected(true);
    setTotalSaved(totalBankBalance);
  };

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => { setIsSyncing(false); alert("Account data synced successfully!"); }, 1500);
  };

  const descriptionStyle: CSSProperties = { color: "#5a7a96", fontSize: "0.875rem", fontWeight: 300, lineHeight: 1.625 };
  const sectionHeaderStyle: CSSProperties = { fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f", fontWeight: 500 };

  return (
    <>
      <style>{`
        .st-toolbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          height: 60px; display: flex; align-items: center;
          justify-content: space-between; padding: 0 0.6rem;
          background: rgba(30,60,100,0.55);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.2);
          box-shadow: 0 2px 24px rgba(10,30,70,0.25);
        }
        .st-toolbar-logo {
          height: 105px; filter: brightness(0) invert(1); opacity: 1;
          cursor: pointer; object-fit: contain; margin-top: 8px;
        }
        .st-menu-btn {
          background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.35);
          border-radius: 10px; color: white; width: 40px; height: 40px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; backdrop-filter: blur(8px); transition: background 0.2s;
        }
        .st-menu-btn:hover { background: rgba(255,255,255,0.28); }
        .st-drawer {
          position: fixed; top: 0; right: 0; bottom: 0; width: 260px;
          background: rgba(10,22,35,0.92); backdrop-filter: blur(24px);
          z-index: 200; padding: 2rem 1.5rem; display: flex;
          flex-direction: column; gap: 1.5rem;
          transform: translateX(100%);
          transition: transform 0.32s cubic-bezier(0.22,1,0.36,1);
        }
        .st-drawer.open { transform: translateX(0); }
        .st-drawer a { color: rgba(255,255,255,0.75); text-decoration: none; font-size: 0.95rem; font-weight: 300; letter-spacing: 0.05em; transition: color 0.15s; }
        .st-drawer a:hover { color: white; }
        .st-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.3); z-index: 150; opacity: 0; pointer-events: none; transition: opacity 0.25s; }
        .st-overlay.open { opacity: 1; pointer-events: all; }

        .target-input {
          font-size: 1.875rem;
          font-weight: 400;
          color: #1a2e3f;
          background: transparent;
          border: none;
          border-bottom: 2px solid rgba(58,127,193,0.4);
          outline: none;
          width: 100%;
          padding: 0;
          font-family: inherit;
          transition: border-color 0.2s;
        }
        .target-input:focus { border-bottom-color: #3a7fc1; }
        .target-input::placeholder { color: rgba(90,122,150,0.35); font-size: 1.2rem; }
        /* hide number input arrows */
        .target-input::-webkit-outer-spin-button,
        .target-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .target-input[type=number] { -moz-appearance: textfield; }
      `}</style>

      {/* ── NAVBAR ── */}
      <div className={`st-overlay${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className={`st-drawer${menuOpen ? " open" : ""}`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <img src={dwlloLogo} alt="dwllo" className="st-toolbar-logo" />
          <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>
            <X size={20} />
          </button>
        </div>
        <a href="/dashboard">Properties</a>
        <a href="/risk-analysis">Risk Analysis</a>
        <a href="/roundup">RoundUp Buddy</a>
        <a href="/property-evaluation">Property Value</a>
        <a href="/login">Log In</a>
      </div>
      <nav className="st-toolbar">
        <img src={dwlloLogo} alt="dwllo" className="st-toolbar-logo" onClick={() => navigate("/")} />
        <button className="st-menu-btn" onClick={() => setMenuOpen(true)}><Menu size={18} /></button>
      </nav>

      {/* ── PAGE ── */}
      <div style={{ minHeight: "100vh", background: "#e6f2ff", fontFamily: "var(--font-family)", paddingTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          {/* Header */}
          <div className="mb-1">
            <h1 style={{ fontSize: "4rem", marginBottom: "0.5rem", color: "#1a2e3f", fontWeight: 300, fontFamily: "'Cormorant Garamond', serif" }}>
              Savings Tracker
            </h1>
            <p style={descriptionStyle}>Track your down payment savings and reach your homeownership goals</p>
          </div>

          {/* ── Plaid Connection Banner ── */}
          {!isPlaidConnected && (
            <div className="rounded-xl px-6 pb-6 pt-2 mb-8">
              <div style={{ position: "relative" }}>
                {/* Left: text */}
                <div className="max-w-xl">
                  <h2 className="mb-2 text-xs font-medium uppercase tracking-widest" style={{ color: "#5a7a96" }}>
                    Connect Your Bank Accounts
                  </h2>
                  <p className="text-slate-700 mb-4" style={descriptionStyle}>
                    Link your accounts securely with Plaid to automatically track your savings progress in real-time.
                    Your data is encrypted and never shared.
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1rem 0", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {["Automatic balance updates", "Track progress across multiple accounts", "Bank-level security with 256-bit encryption"].map((item) => (
                      <li key={item} className="flex items-center gap-2" style={{ color: "#1a2e3f", fontSize: "0.95rem", fontWeight: 500 }}>
                        <span style={{ color: "#22c55e" }}>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={handlePlaidConnect}
                    className="rounded-full px-10 py-4 text-sm font-medium tracking-[0.15em] uppercase transition-all hover:brightness-110 hover:-translate-y-1"
                    style={{ background: "#1a2e3f", color: "white", letterSpacing: "0.15em", boxShadow: "0 10px 30px rgba(26,46,63,0.25)" }}
                  >
                    Connect with Plaid
                  </button>
                </div>

                {/* Right: animation — plays ONCE then freezes on last frame */}
                <div className="hidden md:block" style={{ position: "absolute", right: 0, top: "-100px", width: 400, height: 400, pointerEvents: "none" }}>
                  <Lottie
                    lottieRef={lottieRef}
                    animationData={onlinePaymentAnimation}
                    loop={false}
                    style={{ width: 400, height: 400 }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ── Connected Accounts ── */}
          {isPlaidConnected && (
            <div className="rounded-xl p-6 mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl mb-1 flex items-center gap-2" style={sectionHeaderStyle}>
                    <LinkIcon className="w-5 h-5 text-green-600" />
                    Connected Accounts
                  </h2>
                  <p className="text-sm text-gray-600" style={descriptionStyle}>Last synced: {new Date().toLocaleTimeString()}</p>
                </div>
                <Button onClick={handleSync} variant="outline" disabled={isSyncing} className="flex items-center gap-2">
                  <RefreshCw className={`w-4 h-4 ${isSyncing ? "animate-spin" : ""}`} />
                  {isSyncing ? "Syncing..." : "Sync Now"}
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="p-4 rounded-lg border border-gray-200 bg-white/80">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-gray-900">{account.name}</p>
                        <p className="text-sm text-gray-500 capitalize">{account.type}</p>
                      </div>
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">Active</span>
                    </div>
                    <p className="text-2xl text-gray-900">${account.balance.toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 border border-blue-200 rounded-lg bg-blue-50/50">
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Total Available for Down Payment:</span> ${totalBankBalance.toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {/* ── Summary Cards ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            {/* Total Saved */}
            <div className="rounded-3xl p-8 transition-all" style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(90,143,187,0.12)", boxShadow: "0 4px 24px rgba(90,143,187,0.08)" }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <PiggyBank className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-gray-600 text-sm" style={sectionHeaderStyle}>Total Saved</span>
              </div>
              <p className="text-3xl text-gray-900">${totalSaved.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1" style={descriptionStyle}>
                {isPlaidConnected ? "From connected accounts" : "Across all goals"}
              </p>
            </div>

            {/* Total Target — click to edit */}
            <div
              className="rounded-3xl p-8 transition-all cursor-text"
              style={{ background: "rgba(255,255,255,0.85)", border: `1px solid ${isEditingTarget ? "rgba(58,127,193,0.35)" : "rgba(90,143,187,0.12)"}`, boxShadow: "0 4px 24px rgba(90,143,187,0.08)" }}
              onClick={() => setIsEditingTarget(true)}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-600 text-sm" style={sectionHeaderStyle}>Total Target</span>
              </div>
              {isEditingTarget ? (
                <input
                  className="target-input"
                  type="number"
                  autoFocus
                  placeholder="Enter amount..."
                  value={targetInput}
                  onChange={(e) => setTargetInput(e.target.value)}
                  onBlur={() => setIsEditingTarget(false)}
                  onKeyDown={(e) => { if (e.key === "Enter") setIsEditingTarget(false); }}
                />
              ) : (
                <p className="text-3xl text-gray-900">
                  {totalTarget > 0
                    ? `$${totalTarget.toLocaleString()}`
                    : <span style={{ color: "rgba(90,122,150,0.4)", fontSize: "1.25rem", fontWeight: 300 }}>Tap to set target</span>
                  }
                </p>
              )}
              <p className="text-sm text-gray-500 mt-1" style={descriptionStyle}>Combined goals</p>
            </div>

            {/* Progress */}
            <div className="rounded-3xl p-8 transition-all" style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(90,143,187,0.12)", boxShadow: "0 4px 24px rgba(90,143,187,0.08)" }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-gray-600 text-sm" style={sectionHeaderStyle}>Progress</span>
              </div>
              <p className="text-3xl text-gray-900">{progressPct}%</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${progressPct}%`, background: "#1a2e3f" }} />
              </div>
            </div>

          </div>

          {/* ── Savings Tips ── */}
          <hr style={{ border: "none", height: "1px", background: "rgba(26,46,63,0.12)", margin: "0 0 2rem 0" }} />
          <div className="rounded-2xl p-6 mb-4" style={{ background: "rgba(255,255,255,0.6)", border: "1px solid rgba(90,143,187,0.12)" }}>
            <h2 className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#5a7a96" }}>Savings Tips</h2>
            <ul className="space-y-3" style={descriptionStyle}>
              {[
                "Aim for a 20% down payment to avoid PMI (Private Mortgage Insurance) and get better loan terms",
                "Set up automatic transfers to your savings account each payday",
                "Consider a high-yield savings account to earn more on your down payment fund",
                "Budget for closing costs (typically 2–5% of home price) in addition to your down payment",
                ...(isPlaidConnected ? ["Your accounts are securely connected. Data syncs automatically every 24 hours"] : []),
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span style={{ color: "#3a7fc1", marginTop: "0.1rem" }}>•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#0f1e2b", color: "#7a9ab8" }}>
        <div className="px-8 pt-16 pb-8">
          <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
            <div className="space-y-5">
              <img src={dwlloLogo} alt="dwllo" className="h-7 select-none" style={{ filter: "brightness(0) invert(0.7)" }} />
              <p className="text-xs font-light leading-relaxed" style={{ color: "#3a5878" }}>Your thoughtful companion for smarter property decisions.</p>
              <div className="flex gap-4" style={{ color: "#3a5878" }}>
                <Facebook className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
                <Twitter className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
                <Instagram className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
                <Linkedin className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              </div>
            </div>
            {[
              { title: "Company", links: ["Contact Us", "About Us", "Blog", "FAQs"] },
              { title: "Help", links: ["Help Center", "How dwllo Works", "Security Practices", "Editorial Guidelines"] },
              { title: "Legal", links: ["Privacy Policy", "TX Privacy Policy", "Terms of Service", "Data Preferences"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 className="mb-5 text-xs font-medium uppercase tracking-widest" style={{ color: "#5a7a96" }}>{title}</h4>
                <ul className="space-y-3 text-xs font-light" style={{ color: "#3a5878" }}>
                  {links.map((l) => (<li key={l}><a href="#" className="transition-colors hover:text-slate-300">{l}</a></li>))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mx-auto max-w-7xl border-t pt-8 text-center text-xs" style={{ borderColor: "#1a3048", color: "#2a4060" }}>
            © 2026 dwllo. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}