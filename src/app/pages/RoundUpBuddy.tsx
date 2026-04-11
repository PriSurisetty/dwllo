import { useState, useEffect } from "react";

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
  const [history, setHistory] = useState<RoundUpHistory | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [simulateAmount, setSimulateAmount] = useState("");
  const [simulateName, setSimulateName] = useState("");
  const [simulateCategory, setSimulateCategory] = useState("Shopping");
  const [transferMode, setTransferMode] = useState<"manual" | "auto">(
    () => (localStorage.getItem(LS_MODE_KEY) as "manual" | "auto") ?? "manual"
  );
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    () => {
      const saved = localStorage.getItem(LS_CATS_KEY);
      return saved ? JSON.parse(saved) : CATEGORIES;
    }
  );

  // Persist settings to localStorage
  useEffect(() => { localStorage.setItem(LS_MODE_KEY, transferMode); }, [transferMode]);
  useEffect(() => { localStorage.setItem(LS_CATS_KEY, JSON.stringify(selectedCategories)); }, [selectedCategories]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  // Fetch round-up history
  const fetchHistory = () => {
    fetch("http://127.0.0.1:5001/roundup/history")
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch((err) => console.error("Error fetching history:", err));
  };

  useEffect(() => {
    fetchHistory();
    const interval = setInterval(fetchHistory, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, []);


  const handleSimulate = async () => {
    if (!simulateAmount || parseFloat(simulateAmount) <= 0) return;
    setIsLoading(true);
    try {
      await fetch("http://127.0.0.1:5001/roundup/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: parseFloat(simulateAmount),
          name: simulateName || "Test Transaction",
          category: simulateCategory,
        }),
      });
      setSimulateAmount("");
      setSimulateName("");
      if (transferMode === "auto" && selectedCategories.includes(simulateCategory)) {
        await fetch("http://127.0.0.1:5001/roundup/transfer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ categories: selectedCategories }),
        });
      }
      fetchHistory();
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

  const fieldStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.75rem 1rem",
    borderRadius: "12px",
    border: "1px solid #dbe3f0",
    background: "#f8fbff",
    color: "#1f2937",
    fontSize: "15px",
    outline: "none",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #f8fbff 0%, #f3f6fb 100%)",
      padding: "3rem 1.25rem",
    }}>
      <div style={{ maxWidth: "860px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{
            display: "inline-block",
            padding: "0.45rem 0.9rem",
            borderRadius: "999px",
            background: "#eaf2ff",
            color: "#1a6ef5",
            fontSize: "13px",
            fontWeight: 600,
            marginBottom: "1rem",
          }}>
            BudgetBuddy Feature
          </div>
          <h1 style={{ fontSize: "2.2rem", color: "#111827", marginBottom: "0.5rem" }}>
            RoundUpBuddy
          </h1>
          <p style={{ color: "#6b7280", fontSize: "1rem", lineHeight: 1.6 }}>
            Every purchase gets rounded up to the nearest dollar. The difference goes straight into your savings.
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
          <div style={{
            background: "white",
            borderRadius: "18px",
            padding: "1.5rem",
            boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
            border: "1px solid #eef2f7",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.85rem", marginBottom: "0.5rem" }}>Total Saved</p>
            <p style={{ fontSize: "2rem", fontWeight: 700, color: "#16a34a" }}>
              ${history?.total_saved.toFixed(2) ?? "0.00"}
            </p>
            <p style={{ color: "#9ca3af", fontSize: "0.8rem" }}>Transferred to savings</p>
          </div>
          <div style={{
            background: "white",
            borderRadius: "18px",
            padding: "1.5rem",
            boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
            border: "1px solid #eef2f7",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.85rem", marginBottom: "0.5rem" }}>Pending Round-Ups</p>
            <p style={{ fontSize: "2rem", fontWeight: 700, color: "#1a6ef5" }}>
              ${history?.total_pending.toFixed(2) ?? "0.00"}
            </p>
            <p style={{ color: "#9ca3af", fontSize: "0.8rem" }}>Ready to transfer</p>
          </div>
        </div>

        {/* Transfer Mode Toggle */}
        <div style={{
          background: "white",
          borderRadius: "18px",
          padding: "1.25rem 1.5rem",
          boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
          border: "1px solid #eef2f7",
          marginBottom: "1.5rem",
        }}>
          <p style={{ fontWeight: 700, color: "#111827", marginBottom: "0.25rem" }}>Transfer Mode</p>
          <p style={{ color: "#6b7280", fontSize: "0.85rem", marginBottom: "1rem" }}>
            Choose how round-ups are moved to your savings.
          </p>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            {(["manual", "auto"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setTransferMode(mode)}
                style={{
                  flex: 1,
                  padding: "0.75rem",
                  borderRadius: "12px",
                  border: `2px solid ${transferMode === mode ? "#7c3aed" : "#e5e7eb"}`,
                  background: transferMode === mode ? "#f5f0ff" : "white",
                  color: transferMode === mode ? "#7c3aed" : "#6b7280",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {mode === "manual" ? "Manual" : "Automatic"}
                <p style={{ fontSize: "0.75rem", fontWeight: 400, marginTop: "0.25rem", color: transferMode === mode ? "#9d6fe8" : "#9ca3af" }}>
                  {mode === "manual" ? "You control when to transfer" : "Transfers after each transaction"}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Transfer Button — only shown in manual mode */}
        {/* Category Auto-Transfer Settings — only shown in auto mode */}
        {transferMode === "auto" && (
          <div style={{
            background: "white",
            borderRadius: "18px",
            padding: "1.25rem 1.5rem",
            boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
            border: "1px solid #eef2f7",
            marginBottom: "1.5rem",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.25rem" }}>
              <p style={{ fontWeight: 700, color: "#111827" }}>Auto-Transfer Categories</p>
              <button
                onClick={() =>
                  setSelectedCategories(selectedCategories.length === CATEGORIES.length ? [] : CATEGORIES)
                }
                style={{
                  background: "none",
                  border: "none",
                  color: "#1a6ef5",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                {selectedCategories.length === CATEGORIES.length ? "Deselect All" : "Select All"}
              </button>
            </div>
            <p style={{ color: "#6b7280", fontSize: "0.85rem", marginBottom: "1rem" }}>
              Round-ups from these categories will transfer automatically after each purchase.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
              {CATEGORIES.map((cat) => {
                const active = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.6rem 0.85rem",
                      borderRadius: "10px",
                      border: `2px solid ${active ? "#7c3aed" : "#e5e7eb"}`,
                      background: active ? "#f5f0ff" : "white",
                      color: active ? "#7c3aed" : "#6b7280",
                      fontWeight: 600,
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <span style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "4px",
                      border: `2px solid ${active ? "#7c3aed" : "#d1d5db"}`,
                      background: active ? "#7c3aed" : "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      {active && (
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </span>
                    {cat}
                  </button>
                );
              })}
            </div>
            {selectedCategories.length === 0 && (
              <p style={{ color: "#f59e0b", fontSize: "0.8rem", marginTop: "0.75rem", fontWeight: 600 }}>
                No categories selected — no round-ups will auto-transfer.
              </p>
            )}
          </div>
        )}

        {transferMode === "manual" && (
        <div style={{ marginBottom: "1.5rem" }}>
          <button
            onClick={handleTransfer}
            disabled={isLoading || !history || history.total_pending === 0}
            style={{
              width: "100%",
              padding: "1rem",
              borderRadius: "14px",
              border: "none",
              background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
              color: "white",
              fontWeight: 700,
              fontSize: "0.95rem",
              cursor: "pointer",
              opacity: isLoading || !history || history.total_pending === 0 ? 0.6 : 1,
            }}
          >
            Transfer to Savings
          </button>
        </div>
        )}

        {/* Simulate Transaction (Sandbox Testing) */}
        <div style={{
          background: "white",
          borderRadius: "18px",
          padding: "1.5rem",
          boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
          border: "1px solid #eef2f7",
          marginBottom: "1.5rem",
        }}>
          <h3 style={{ fontWeight: 700, color: "#111827", marginBottom: "0.25rem" }}>
            Simulate a Transaction
          </h3>
          <p style={{ color: "#6b7280", fontSize: "0.85rem", marginBottom: "1rem" }}>
            Sandbox testing — simulate a purchase to see the round-up in action
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: "0.75rem", alignItems: "end" }}>
            <div>
              <label style={{ fontSize: "0.8rem", color: "#374151", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
                Amount ($)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="6.50"
                value={simulateAmount}
                onChange={(e) => setSimulateAmount(e.target.value)}
                style={fieldStyle}
              />
            </div>
            <div>
              <label style={{ fontSize: "0.8rem", color: "#374151", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
                Merchant Name
              </label>
              <input
                type="text"
                placeholder="Starbucks"
                value={simulateName}
                onChange={(e) => setSimulateName(e.target.value)}
                style={fieldStyle}
              />
            </div>
            <div>
              <label style={{ fontSize: "0.8rem", color: "#374151", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
                Category
              </label>
              <select
                value={simulateCategory}
                onChange={(e) => setSimulateCategory(e.target.value)}
                style={fieldStyle}
              >
                <option value="Shopping">Shopping</option>
                <option value="Food and Drink">Food and Drink</option>
                <option value="Travel">Travel</option>
                <option value="Gas">Gas</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Entertainment">Entertainment</option>
              </select>
            </div>
            <button
              onClick={handleSimulate}
              disabled={isLoading}
              style={{
                padding: "0.75rem 1.25rem",
                borderRadius: "12px",
                border: "none",
                background: "linear-gradient(135deg, #1a6ef5, #1557cc)",
                color: "white",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              + Add
            </button>
          </div>
        </div>

        {/* Transaction History */}
        <div style={{
          background: "white",
          borderRadius: "18px",
          padding: "1.5rem",
          boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
          border: "1px solid #eef2f7",
        }}>
          <h3 style={{ fontWeight: 700, color: "#111827", marginBottom: "1rem" }}>
            Transaction History
          </h3>
          {!history || history.transactions.length === 0 ? (
            <p style={{ color: "#9ca3af", textAlign: "center", padding: "2rem 0" }}>
              No transactions yet. Simulate one above or connect your bank!
            </p>
          ) : (
            <div style={{ display: "grid", gap: "0.5rem" }}>
              {/* Table Header */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                padding: "0.5rem 0.75rem",
                background: "#f8fbff",
                borderRadius: "10px",
              }}>
                {["Merchant", "Category", "Amount", "Round-Up", "Status"].map((h) => (
                  <span key={h} style={{ fontSize: "0.78rem", fontWeight: 700, color: "#6b7280" }}>{h}</span>
                ))}
              </div>
              {/* Rows */}
              {history.transactions.map((txn) => (
                <div key={txn.id} style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                  padding: "0.75rem",
                  borderRadius: "10px",
                  border: "1px solid #f1f5f9",
                  alignItems: "center",
                }}>
                  <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#111827" }}>{txn.name}</span>
                  <span style={{ fontSize: "0.85rem", color: "#6b7280" }}>{txn.category}</span>
                  <span style={{ fontSize: "0.9rem", color: "#374151" }}>${txn.amount.toFixed(2)}</span>
                  <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#1a6ef5" }}>+${txn.roundup.toFixed(2)}</span>
                  <span style={{
                    display: "inline-block",
                    padding: "0.2rem 0.6rem",
                    borderRadius: "999px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    background: txn.status === "transferred" ? "#dcfce7" : "#eff6ff",
                    color: txn.status === "transferred" ? "#16a34a" : "#1a6ef5",
                  }}>
                    {txn.status === "transferred" ? "Transferred" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}