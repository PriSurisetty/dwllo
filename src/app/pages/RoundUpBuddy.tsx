import { useState, useEffect, CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "../components/ui/select";
import { 
  Plus, Settings2, History, Facebook, Twitter, Instagram, Linkedin, Menu, X,
} from "lucide-react";
import dwlloLogo from "../assets/dwllo-logo.png";

interface Transaction {
  id: number;
  name: string;
  amount: number;
  roundup: number;
  date: string;
  category: string;
  status: "pending" | "transferred";
}

interface RoundUpHistory {
  transactions: Transaction[];
  total_saved: number;
  total_pending: number;
}

const CATEGORIES = ["Shopping", "Food and Drink", "Travel", "Gas", "Healthcare", "Entertainment"];
const LS_MODE_KEY = "roundup_transfer_mode";
const LS_CATS_KEY = "roundup_auto_categories";

export function RoundUpBuddy() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPlaidConnected, setIsPlaidConnected] = useState(false);
  const [history, setHistory] = useState<RoundUpHistory | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [simulateAmount, setSimulateAmount] = useState("");
  const [simulateName, setSimulateName] = useState("");
  const [simulateCategory, setSimulateCategory] = useState("Shopping");
  const [transferMode, setTransferMode] = useState<"manual" | "auto">(
    () => (localStorage.getItem(LS_MODE_KEY) as "manual" | "auto") ?? "manual"
  );

  // MODIFIED: Initial state now defaults to all categories selected
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    () => {
      const saved = localStorage.getItem(LS_CATS_KEY);
      return saved ? JSON.parse(saved) : CATEGORIES; 
    }
  );

  const fetchHistory = () => {
    fetch("http://127.0.0.1:5001/roundup/history")
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch((err) => console.error("Error fetching history:", err));
  };

  useEffect(() => {
    fetchHistory();
    const interval = setInterval(fetchHistory, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem(LS_MODE_KEY, transferMode);
    localStorage.setItem(LS_CATS_KEY, JSON.stringify(selectedCategories));
  }, [transferMode, selectedCategories]);

  const handleSimulate = async () => {
    const amountNum = parseFloat(simulateAmount);
    if (!simulateAmount || amountNum <= 0) return;
    
    setIsLoading(true);
    const roundupValue = Math.ceil(amountNum) - amountNum;
    const isAuto = transferMode === "auto" && selectedCategories.includes(simulateCategory);

    try {
      const response = await fetch("http://127.0.0.1:5001/roundup/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amountNum,
          name: simulateName || "Test Transaction",
          category: simulateCategory,
        }),
      });

      if (response.ok) {
        // Optimistic UI Update
        const newTxn: Transaction = {
          id: Date.now(),
          name: simulateName || "Test Transaction",
          amount: amountNum,
          roundup: roundupValue,
          date: new Date().toISOString(),
          category: simulateCategory,
          status: isAuto ? "transferred" : "pending"
        };

        setHistory(prev => {
          if (!prev) return null;
          return {
            ...prev,
            transactions: [newTxn, ...prev.transactions],
            total_pending: isAuto ? prev.total_pending : prev.total_pending + roundupValue,
            total_saved: isAuto ? prev.total_saved + roundupValue : prev.total_saved
          };
        });

        if (isAuto) {
          await fetch("http://127.0.0.1:5001/roundup/transfer", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
          });
        }

        setSimulateAmount("");
        setSimulateName("");
        setTimeout(fetchHistory, 500);
      }
    } catch (error) {
      console.error("Simulate error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTransfer = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5001/roundup/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      alert(`Successfully transferred $${data.amount_transferred} to savings!`);
      fetchHistory();
    } catch (error) {
      console.error("Transfer error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  // ─── STYLING ───
  const pageStyle: CSSProperties = {
    minHeight: "100vh",
    background: "#e6f2ff",
    fontFamily: "'Lexend Deca', sans-serif",
  };

  const pageTitleStyle: CSSProperties = {
    fontSize: "4rem",
    fontFamily: "'Cormorant Garamond', serif",
    color: "#1a2e3f",
    fontWeight: 300,
    marginBottom: "0.5rem",
  };

  const sectionHeaderStyle: CSSProperties = {
    fontSize: "0.875rem",
    fontWeight: 500,
    color: "#1a2e3f",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    marginBottom: "1.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.6rem"
  };

  const dwlloOutlineBox: CSSProperties = {
    border: "1px solid #d1d5db", 
    borderRadius: "24px",
    padding: "2rem",
    marginBottom: "2.5rem",
    background: "rgba(255,255,255,0.2)",
  };

  const dwlloDashedBox: CSSProperties = {
    border: "2px dashed #d1d5db", 
    borderRadius: "24px",
    padding: "2rem",
    marginBottom: "2.5rem",
    background: "transparent",
  };

  const dwlloButtonStyle: CSSProperties = {
    background: "#1a2e3f",
    color: "white",
    borderRadius: "999px",
    padding: "0.6rem 1.5rem",
    fontSize: "0.7rem",
    fontWeight: 500,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    border: "none",
  };

  return (
    <>
      <style>{`
        .dw-toolbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: 60px; display: flex; align-items: center; justify-content: space-between; padding: 0 0.6rem; background: rgba(30,60,100,0.55); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.2); box-shadow: 0 2px 24px rgba(10,30,70,0.25); }
        .dw-toolbar-logo { height: 105px; filter: brightness(0) invert(1); opacity: 1; cursor: pointer; object-fit: contain; margin-top: 8px; }
        .dw-menu-btn { background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.35); border-radius: 10px; color: white; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer; backdrop-filter: blur(8px); transition: background 0.2s; }
        .dw-menu-btn:hover { background: rgba(255,255,255,0.28); }
        .dw-drawer { position: fixed; top: 0; right: 0; bottom: 0; width: 260px; background: rgba(10,22,35,0.92); backdrop-filter: blur(24px); z-index: 200; padding: 2rem 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; transform: translateX(100%); transition: transform 0.32s cubic-bezier(0.22,1,0.36,1); }
        .dw-drawer.open { transform: translateX(0); }
        .dw-drawer a { color: rgba(255,255,255,0.75); text-decoration: none; font-size: 0.95rem; font-weight: 300; letter-spacing: 0.05em; transition: color 0.15s; }
        .dw-drawer a:hover { color: white; }
        .dw-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.3); z-index: 150; opacity: 0; pointer-events: none; transition: opacity 0.25s; }
        .dw-overlay.open { opacity: 1; pointer-events: all; }
      `}</style>

      <div className={`dw-overlay${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className={`dw-drawer${menuOpen ? " open" : ""}`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <img src={dwlloLogo} alt="dwllo" className="dw-toolbar-logo" />
          <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer" }}><X size={20} /></button>
        </div>
        <a href="/dashboard">Properties</a>
        <a href="/risk-analysis">Risk Analysis</a>
        <a href="/savings">Savings Tracker</a>
        <a href="/property-evaluation">Property Value</a>
        <a href="/login">Log In</a>
      </div>
      <nav className="dw-toolbar">
        <img src={dwlloLogo} alt="dwllo" className="dw-toolbar-logo" onClick={() => navigate("/")} />
        <button className="dw-menu-btn" onClick={() => setMenuOpen(true)}><Menu size={18} /></button>
      </nav>

    <div style={{ ...pageStyle, paddingTop: "80px" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        
        <div style={{ marginBottom: "4rem" }}>
          <h1 style={pageTitleStyle}>RoundUp Buddy</h1>
          <p style={{ color: "#5a7a96", fontWeight: 300 }}>
            Smart savings built into your daily spending habits.
          </p>
        </div>

        {/* ── Connect with Plaid ── */}
        {!isPlaidConnected && (
          <div style={{
            background: "linear-gradient(135deg, #1a2e3f 0%, #243f58 100%)",
            borderRadius: "24px",
            marginBottom: "3rem",
            overflow: "hidden",
            position: "relative",
            boxShadow: "0 12px 40px rgba(26,46,63,0.25)",
            display: "flex",
            alignItems: "stretch",
          }}>
            {/* subtle glow orbs */}
            <div style={{ position: "absolute", top: -50, right: 180, width: 180, height: 180, borderRadius: "50%", background: "rgba(90,143,187,0.15)", filter: "blur(30px)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -30, right: 60, width: 120, height: 120, borderRadius: "50%", background: "rgba(90,143,187,0.1)", filter: "blur(20px)", pointerEvents: "none" }} />

            {/* Left: copy + CTA */}
            <div style={{ flex: 1, padding: "2.2rem 2.5rem", position: "relative", zIndex: 1 }}>
              <p style={{ fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "0.75rem" }}>
                Connect Your Bank
              </p>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.65rem", fontWeight: 400, color: "white", lineHeight: 1.25, marginBottom: "0.6rem" }}>
                Link accounts to start rounding up automatically
              </h3>
              <p style={{ color: "rgba(255,255,255,0.45)", fontWeight: 300, fontSize: "0.82rem", lineHeight: 1.65, marginBottom: "1.4rem", maxWidth: "340px" }}>
                Every purchase rounds up to the nearest dollar — spare change goes straight to savings.
              </p>

              <div style={{ display: "flex", gap: "1.5rem", marginBottom: "1.6rem", flexWrap: "wrap" }}>
                {[
                  { icon: "⚡", label: "Auto transaction detection" },
                  { icon: "🔒", label: "256-bit encryption" },
                  { icon: "🔄", label: "Real-time sync" },
                ].map(({ icon, label }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <span style={{ fontSize: "0.75rem" }}>{icon}</span>
                    <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.75rem", fontWeight: 300 }}>{label}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  alert(
                    "Plaid integration would open here. In production, this would:\n\n" +
                    "1. Open Plaid Link modal\n2. User selects their bank\n3. Authenticates securely\n" +
                    "4. Returns access token\n5. Backend exchanges token and fetches transaction data\n6. Saves to database"
                  );
                  setIsPlaidConnected(true);
                }}
                style={{
                  background: "white", color: "#1a2e3f", border: "none",
                  borderRadius: "999px", padding: "0.7rem 1.8rem",
                  fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.15em",
                  textTransform: "uppercase", cursor: "pointer",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  display: "inline-flex", alignItems: "center", gap: "0.45rem",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 10px 28px rgba(0,0,0,0.28)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)"; }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1a2e3f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
                Connect with Plaid
              </button>
            </div>

            {/* Right: bank selector mockup */}
            <div style={{
              width: 280, flexShrink: 0,
              borderLeft: "1px solid rgba(255,255,255,0.07)",
              background: "rgba(0,0,0,0.15)",
              display: "flex", flexDirection: "column",
              justifyContent: "center",
              padding: "1.8rem 1.6rem",
              position: "relative", zIndex: 1,
              gap: "0.6rem",
            }}>
              <p style={{ fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "0.4rem" }}>
                Select a provider
              </p>
              {/* 2×2 bank grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "0.6rem" }}>
                {[
                  { name: "Chase", color: "#1a478a" },
                  { name: "Wells Fargo", color: "#b33a00" },
                  { name: "Bank of America", color: "#c0392b" },
                  { name: "Citibank", color: "#003e88" },
                ].map((bank) => (
                  <div key={bank.name} style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    padding: "0.55rem 0.7rem",
                    display: "flex", alignItems: "center", gap: "0.45rem",
                    cursor: "default",
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: bank.color, flexShrink: 0 }} />
                    <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.65)", fontWeight: 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{bank.name}</span>
                  </div>
                ))}
              </div>
              {/* divider */}
              <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", margin: "0.2rem 0" }} />
              {/* mock login form */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "0.45rem 0.7rem" }}>
                  <p style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.3)", marginBottom: "0.15rem", letterSpacing: "0.08em" }}>USERNAME</p>
                  <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)" }}>user@email.com</p>
                </div>
                <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "0.45rem 0.7rem" }}>
                  <p style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.3)", marginBottom: "0.15rem", letterSpacing: "0.08em" }}>PASSWORD</p>
                  <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em" }}>••••••</p>
                </div>
                <div style={{
                  background: "rgba(255,255,255,0.12)", borderRadius: "8px",
                  padding: "0.45rem", textAlign: "center",
                  fontSize: "0.65rem", fontWeight: 500, color: "rgba(255,255,255,0.5)",
                  letterSpacing: "0.1em",
                }}>
                  CONNECT SECURELY →
                </div>
              </div>
              <p style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.2)", textAlign: "center", marginTop: "0.2rem" }}>12,000+ institutions supported</p>
            </div>
          </div>
        )}

        {isPlaidConnected && (
          <div style={{
            background: "linear-gradient(135deg, rgba(220,252,231,0.7), rgba(187,247,208,0.4))",
            border: "1px solid rgba(34,197,94,0.3)",
            borderRadius: "20px",
            padding: "1.1rem 1.8rem",
            marginBottom: "3rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div>
              <span style={{ color: "#1a2e3f", fontSize: "0.88rem", fontWeight: 600, display: "block" }}>Bank account connected via Plaid</span>
              <span style={{ color: "#5a7a96", fontSize: "0.78rem", fontWeight: 300 }}>Transactions are being tracked automatically.</span>
            </div>
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", marginBottom: "4rem" }}>
          <div style={{ flex: 1, paddingRight: "3rem" }}>
            <h2 style={{ ...sectionHeaderStyle, marginBottom: "0.5rem" }}>Total Saved</h2>
            <div style={{ fontSize: "4.5rem", fontWeight: 300, color: "#1a2e3f", fontFamily: "'Cormorant Garamond', serif" }}>
              ${history?.total_saved.toFixed(2) ?? "0.00"}
            </div>
          </div>
          
          <div style={{ width: "1px", height: "100px", background: "white" }}></div>

          <div style={{ flex: 1, paddingLeft: "3rem" }}>
            <h2 style={{ ...sectionHeaderStyle, marginBottom: "0.5rem" }}>Pending Transfer</h2>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: "4.5rem", fontWeight: 300, color: "#5a8fbb", fontFamily: "'Cormorant Garamond', serif" }}>
                ${history?.total_pending.toFixed(2) ?? "0.00"}
              </div>
              <Button onClick={handleTransfer} disabled={isLoading} style={dwlloButtonStyle}>
                {isLoading ? "Processing..." : "Transfer Now"}
              </Button>
            </div>
          </div>
        </div>

        <hr style={{ border: "none", height: "1px", backgroundColor: "rgba(26, 46, 63, 0.15)", marginBottom: "3rem" }} />

        {/* ── Transfer Mode ── */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
            <Settings2 size={15} style={{ color: "#5a7a96" }} />
            <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a7a96" }}>Transfer Mode</span>
          </div>
          <p style={{ fontSize: "0.82rem", color: "#5a7a96", fontWeight: 300, marginBottom: "1.2rem" }}>
            Choose how round-ups move to your savings — on your terms or automatically.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {/* Manual card */}
            <div
              onClick={() => setTransferMode("manual")}
              style={{
                border: transferMode === "manual" ? "2px solid #1a2e3f" : "1px solid #d1d5db",
                borderRadius: "18px",
                padding: "1.4rem 1.6rem",
                background: transferMode === "manual" ? "rgba(26,46,63,0.05)" : "rgba(255,255,255,0.3)",
                cursor: "pointer",
                transition: "all 0.2s",
                position: "relative",
              }}
            >
              {transferMode === "manual" && (
                <div style={{ position: "absolute", top: 14, right: 14, width: 20, height: 20, borderRadius: "50%", background: "#1a2e3f", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              )}
              <div style={{ fontSize: "1.4rem", marginBottom: "0.6rem" }}>🕐</div>
              <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "#1a2e3f", marginBottom: "0.3rem" }}>Manual</p>
              <p style={{ fontSize: "0.78rem", color: "#5a7a96", fontWeight: 300, lineHeight: 1.5 }}>Round-ups accumulate and you choose when to transfer to savings.</p>
            </div>

            {/* Automatic card */}
            <div
              onClick={() => setTransferMode("auto")}
              style={{
                border: transferMode === "auto" ? "2px solid #1a2e3f" : "1px solid #d1d5db",
                borderRadius: "18px",
                padding: "1.4rem 1.6rem",
                background: transferMode === "auto" ? "rgba(26,46,63,0.05)" : "rgba(255,255,255,0.3)",
                cursor: "pointer",
                transition: "all 0.2s",
                position: "relative",
              }}
            >
              {transferMode === "auto" && (
                <div style={{ position: "absolute", top: 14, right: 14, width: 20, height: 20, borderRadius: "50%", background: "#1a2e3f", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              )}
              <div style={{ fontSize: "1.4rem", marginBottom: "0.6rem" }}>⚡</div>
              <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "#1a2e3f", marginBottom: "0.3rem" }}>Automatic</p>
              <p style={{ fontSize: "0.78rem", color: "#5a7a96", fontWeight: 300, lineHeight: 1.5 }}>Round-ups transfer instantly after every qualifying purchase.</p>
            </div>
          </div>

          {/* Auto category selector */}
          {transferMode === "auto" && (
            <div style={{ marginTop: "1.2rem", background: "rgba(255,255,255,0.35)", border: "1px solid #e5e7eb", borderRadius: "16px", padding: "1.2rem 1.5rem" }}>
              <p style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "0.8rem" }}>Auto-transfer for these categories:</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                  <div
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    style={{
                      display: "flex", alignItems: "center", gap: "0.4rem",
                      padding: "0.35rem 0.85rem", borderRadius: "999px", cursor: "pointer",
                      border: selectedCategories.includes(cat) ? "1.5px solid #1a2e3f" : "1px solid #d1d5db",
                      background: selectedCategories.includes(cat) ? "rgba(26,46,63,0.08)" : "rgba(255,255,255,0.5)",
                      transition: "all 0.15s",
                    }}
                  >
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: selectedCategories.includes(cat) ? "#1a2e3f" : "#d1d5db", flexShrink: 0 }} />
                    <span style={{ fontSize: "0.75rem", fontWeight: selectedCategories.includes(cat) ? 500 : 400, color: "#1a2e3f" }}>{cat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Transaction Simulator ── */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
            <Plus size={15} style={{ color: "#5a7a96" }} />
            <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a7a96" }}>Transaction Simulator</span>
          </div>
          <p style={{ fontSize: "0.82rem", color: "#5a7a96", fontWeight: 300, marginBottom: "1.2rem" }}>
            Test how round-ups work by simulating a purchase below.
          </p>

          <div style={{ background: "rgba(255,255,255,0.4)", border: "1.5px dashed #c8d5e0", borderRadius: "18px", padding: "1.6rem 1.8rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1.5fr auto", gap: "1rem", alignItems: "end" }}>
              <div>
                <Label style={{ fontSize: "0.62rem", color: "#5a7a96", textTransform: "uppercase", letterSpacing: "0.12em", display: "block", marginBottom: "0.4rem" }}>Merchant</Label>
                <Input
                  value={simulateName}
                  onChange={(e) => setSimulateName(e.target.value)}
                  placeholder="e.g. Starbucks"
                  style={{ background: "white", borderRadius: "10px", border: "1px solid #e2e8f0", fontSize: "0.88rem" }}
                />
              </div>
              <div>
                <Label style={{ fontSize: "0.62rem", color: "#5a7a96", textTransform: "uppercase", letterSpacing: "0.12em", display: "block", marginBottom: "0.4rem" }}>Amount ($)</Label>
                <Input
                  type="number"
                  value={simulateAmount}
                  onChange={(e) => setSimulateAmount(e.target.value)}
                  placeholder="0.00"
                  style={{ background: "white", borderRadius: "10px", border: "1px solid #e2e8f0", fontSize: "0.88rem" }}
                />
              </div>
              <div>
                <Label style={{ fontSize: "0.62rem", color: "#5a7a96", textTransform: "uppercase", letterSpacing: "0.12em", display: "block", marginBottom: "0.4rem" }}>Category</Label>
                <Select value={simulateCategory} onValueChange={setSimulateCategory}>
                  <SelectTrigger style={{ background: "white", borderRadius: "10px", border: "1px solid #e2e8f0", fontSize: "0.88rem" }}>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleSimulate}
                disabled={isLoading}
                style={{ ...dwlloButtonStyle, padding: "0.65rem 1.4rem", whiteSpace: "nowrap" }}
              >
                {isLoading ? "..." : "Simulate"}
              </Button>
            </div>

            {/* round-up preview */}
            {simulateAmount && parseFloat(simulateAmount) > 0 && (
              <div style={{ marginTop: "1rem", padding: "0.75rem 1rem", background: "rgba(26,46,63,0.05)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: "0.78rem", color: "#5a7a96" }}>Round-up on <strong style={{ color: "#1a2e3f" }}>${parseFloat(simulateAmount).toFixed(2)}</strong></span>
                <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#1a7a4a" }}>
                  +${(Math.ceil(parseFloat(simulateAmount)) - parseFloat(simulateAmount)).toFixed(2)} saved
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Recent Activity ── */}
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.4rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <History size={15} style={{ color: "#5a7a96" }} />
              <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a7a96" }}>Recent Activity</span>
            </div>
            {history?.transactions?.length ? (
              <span style={{ fontSize: "0.72rem", color: "#5a7a96", fontWeight: 300 }}>{history.transactions.length} transaction{history.transactions.length !== 1 ? "s" : ""}</span>
            ) : null}
          </div>
          <p style={{ fontSize: "0.82rem", color: "#5a7a96", fontWeight: 300, marginBottom: "1.2rem" }}>
            A log of every purchase and its round-up amount.
          </p>

          <div style={{ background: "rgba(255,255,255,0.3)", border: "1px solid #e5e7eb", borderRadius: "18px", overflow: "hidden" }}>
            {/* header row */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", padding: "0.9rem 1.5rem", background: "rgba(26,46,63,0.04)", borderBottom: "1px solid #e5e7eb" }}>
              {["Merchant", "Category", "Amount", "Round Up", "Status"].map((h, i) => (
                <span key={h} style={{ fontSize: "0.62rem", color: "#5a7a96", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, textAlign: i === 4 ? "right" : "left" }}>{h}</span>
              ))}
            </div>

            {(!history?.transactions || history.transactions.length === 0) ? (
              <div style={{ padding: "3rem", textAlign: "center" }}>
                <p style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>🧾</p>
                <p style={{ fontSize: "0.88rem", color: "#1a2e3f", fontWeight: 500, marginBottom: "0.3rem" }}>No transactions yet</p>
                <p style={{ fontSize: "0.78rem", color: "#5a7a96", fontWeight: 300 }}>Simulate a purchase above to see your first round-up appear here.</p>
              </div>
            ) : (
              history.transactions.map((txn, i) => (
                <div key={txn.id} style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                  padding: "1rem 1.5rem",
                  alignItems: "center",
                  borderBottom: i < history.transactions.length - 1 ? "1px solid rgba(229,231,235,0.8)" : "none",
                  transition: "background 0.15s",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "9px", background: "rgba(26,46,63,0.07)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontSize: "0.8rem" }}>🛒</span>
                    </div>
                    <span style={{ fontSize: "0.88rem", color: "#1a2e3f", fontWeight: 500 }}>{txn.name}</span>
                  </div>
                  <span style={{ fontSize: "0.78rem", color: "#5a7a96" }}>{txn.category}</span>
                  <span style={{ fontSize: "0.88rem", color: "#1a2e3f" }}>${txn.amount.toFixed(2)}</span>
                  <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#1a7a4a" }}>+${txn.roundup.toFixed(2)}</span>
                  <div style={{ textAlign: "right" }}>
                    <span style={{
                      padding: "0.25rem 0.7rem", borderRadius: "999px",
                      fontSize: "0.62rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em",
                      background: txn.status === "transferred" ? "#dcfce7" : "rgba(26,46,63,0.07)",
                      color: txn.status === "transferred" ? "#16a34a" : "#1a2e3f",
                    }}>
                      {txn.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <footer className="px-8 pt-16 pb-8" style={{ background: "#0f1e2b", color: "#7a9ab8" }}>
        <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-5">
            <img src={dwlloLogo} alt="dwllo" className="h-7 select-none" style={{ filter: "brightness(0) invert(0.7)" }} />
            <p className="text-xs font-light leading-relaxed" style={{ color: "#3a5878" }}>
              Your thoughtful companion for smarter property decisions.
            </p>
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
                {links.map((l) => (
                  <li key={l}><a href="#" className="transition-colors hover:text-slate-300">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-7xl border-t pt-8 text-center text-xs" style={{ borderColor: "#1a3048", color: "#2a4060" }}>
          © 2026 dwllo. All rights reserved.
        </div>
      </footer>
    </div>
    </>
  );
}