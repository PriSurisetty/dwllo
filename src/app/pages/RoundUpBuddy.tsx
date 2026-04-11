import { useState, useEffect, CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Checkbox } from "../components/ui/checkbox";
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

        <hr style={{ border: "none", height: "1px", backgroundColor: "rgba(26, 46, 63, 0.15)", marginBottom: "4rem" }} />

        <h2 style={sectionHeaderStyle}><Settings2 size={18} /> Transfer Mode</h2>
        <div style={dwlloOutlineBox}>
          <div className="flex items-center gap-4 mb-8">
            <span style={{ fontSize: "0.9rem", color: transferMode === "manual" ? "#1a2e3f" : "#5a7a96", fontWeight: transferMode === "manual" ? 600 : 400 }}>Manual</span>
            <Switch checked={transferMode === "auto"} onCheckedChange={(checked) => setTransferMode(checked ? "auto" : "manual")} />
            <span style={{ fontSize: "0.9rem", color: transferMode === "auto" ? "#1a2e3f" : "#5a7a96", fontWeight: transferMode === "auto" ? 600 : 400 }}>Automatic</span>
          </div>
          
          {transferMode === "auto" && (
            <div className="space-y-6">
              {/* MODIFIED: Removed the Select/Deselect All button container */}
              <Label style={{ ...sectionHeaderStyle, fontSize: "0.7rem", marginBottom: "1rem" }}>Auto-transfer for these categories:</Label>
              
              <div className="flex flex-wrap gap-3">
                {CATEGORIES.map(cat => (
                  <div key={cat} className="flex items-center space-x-2 bg-white/40 px-4 py-2 rounded-xl border border-gray-300">
                    <Checkbox id={cat} checked={selectedCategories.includes(cat)} onCheckedChange={() => toggleCategory(cat)} />
                    <label htmlFor={cat} className="text-sm font-medium leading-none cursor-pointer text-[#1a2e3f]">{cat}</label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <h2 style={sectionHeaderStyle}><Plus size={18} /> Transaction Simulator</h2>
        <div style={dwlloDashedBox}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1.5fr 1fr", gap: "1.5rem", alignItems: "end" }}>
            <div className="space-y-2">
              <Label style={{ fontSize: "0.7rem", color: "#5a7a96", textTransform: "uppercase" }}>Merchant</Label>
              <Input 
                value={simulateName} 
                onChange={(e) => setSimulateName(e.target.value)} 
                placeholder="e.g. Starbucks" 
                style={{ background: "rgba(255,255,255,0.6)", borderRadius: "12px", border: "1px solid #d1d5db" }} 
              />
            </div>
            <div className="space-y-2">
              <Label style={{ fontSize: "0.7rem", color: "#5a7a96", textTransform: "uppercase" }}>Amount</Label>
              <Input 
                type="number" 
                value={simulateAmount} 
                onChange={(e) => setSimulateAmount(e.target.value)} 
                placeholder="0.00" 
                style={{ background: "rgba(255,255,255,0.6)", borderRadius: "12px", border: "1px solid #d1d5db" }} 
              />
            </div>
            <div className="space-y-2">
              <Label style={{ fontSize: "0.7rem", color: "#5a7a96", textTransform: "uppercase" }}>Category</Label>
              <Select value={simulateCategory} onValueChange={setSimulateCategory}>
                <SelectTrigger style={{ background: "rgba(255,255,255,0.6)", borderRadius: "12px", border: "1px solid #d1d5db" }}>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleSimulate} disabled={isLoading} style={dwlloButtonStyle}>
              {isLoading ? "..." : "Simulate"}
            </Button>
          </div>
        </div>

        <h2 style={sectionHeaderStyle}><History size={18} /> Recent Activity</h2>
        <div style={dwlloOutlineBox}>
          <div style={{ width: "100%" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", paddingBottom: "1rem", borderBottom: "1px solid #d1d5db" }}>
              {["Merchant", "Category", "Amount", "Round Up", "Status"].map((h, i) => (
                <span key={h} style={{ fontSize: "0.7rem", color: "#5a7a96", textTransform: "uppercase", letterSpacing: "0.1em", textAlign: i === 4 ? "right" : "left" }}>{h}</span>
              ))}
            </div>

            {history?.transactions.map((txn) => (
              <div key={txn.id} style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                padding: "1.25rem 0",
                alignItems: "center",
                borderBottom: "0.5px dotted rgba(26, 46, 63, 0.2)",
              }}>
                <span style={{ fontSize: "0.95rem", color: "#1a2e3f" }}>{txn.name}</span>
                <span style={{ fontSize: "0.85rem", color: "#5a7a96" }}>{txn.category}</span>
                <span style={{ fontSize: "0.95rem", color: "#1a2e3f" }}>${txn.amount.toFixed(2)}</span>
                <span style={{ fontSize: "0.95rem", fontWeight: 600, color: "#5a8fbb" }}>+${txn.roundup.toFixed(2)}</span>
                <div style={{ textAlign: "right" }}>
                  <span style={{
                    padding: "0.3rem 0.8rem",
                    borderRadius: "999px",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    background: txn.status === "transferred" ? "#dcfce7" : "#fff",
                    color: txn.status === "transferred" ? "#16a34a" : "#1a2e3f",
                    border: txn.status === "pending" ? "1px solid #1a2e3f" : "none"
                  }}>
                    {txn.status}
                  </span>
                </div>
              </div>
            ))}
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