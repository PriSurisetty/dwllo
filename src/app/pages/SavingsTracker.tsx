import { useState, useMemo, useRef, type CSSProperties } from "react";
import { PiggyBank, TrendingUp, Target, Plus, Trash2, Link as LinkIcon, RefreshCw, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Lottie from "lottie-react";
import moneyAnimation from "../../assets/Money.json";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import dwlloLogo from "../assets/dwllo-logo.png";

interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
  startDate: string;
}

interface BankAccount {
  id: string;
  name: string;
  type: string;
  balance: number;
  lastSynced: string;
}

export function SavingsTracker() {
  const lottieRef = useRef<any>(null);
  const [isPlaidConnected, setIsPlaidConnected] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  
  // Mock bank accounts (would come from Plaid in real implementation)
  const [bankAccounts] = useState<BankAccount[]>([
    {
      id: "1",
      name: "Chase Checking",
      type: "checking",
      balance: 12500,
      lastSynced: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Ally Savings",
      type: "savings",
      balance: 72500,
      lastSynced: new Date().toISOString(),
    },
  ]);

  const totalBankBalance = bankAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  const [goals, setGoals] = useState<SavingsGoal[]>([
    {
      id: "1",
      name: "Down Payment - Modern Family Home",
      targetAmount: 135000,
      currentAmount: isPlaidConnected ? totalBankBalance : 85000,
      monthlyContribution: 3000,
      startDate: "2025-06-01",
    },
  ]);

  const [newGoal, setNewGoal] = useState({
    name: "",
    targetAmount: 0,
    currentAmount: 0,
    monthlyContribution: 0,
  });

  const handlePlaidConnect = () => {
    // Placeholder for Plaid Link integration
    // In real implementation: usePlaidLink hook would be initialized here
    alert("Plaid integration would open here. In production, this would:\n\n" +
          "1. Open Plaid Link modal\n" +
          "2. User selects their bank\n" +
          "3. Authenticates securely\n" +
          "4. Returns access token\n" +
          "5. Backend exchanges token and fetches account data\n" +
          "6. Saves to Supabase database");
    
    // Mock connection
    setIsPlaidConnected(true);
    
    // Update goals with real balance
    setGoals(goals.map(goal => ({
      ...goal,
      currentAmount: totalBankBalance
    })));
  };

  const handleSync = () => {
    setIsSyncing(true);
    // Simulate API call to refresh Plaid data
    setTimeout(() => {
      setIsSyncing(false);
      alert("Account data synced successfully!");
    }, 1500);
  };

  const addGoal = () => {
    if (newGoal.name && newGoal.targetAmount > 0) {
      setGoals([
        ...goals,
        {
          ...newGoal,
          id: Date.now().toString(),
          startDate: new Date().toISOString().split("T")[0],
        },
      ]);
      setNewGoal({
        name: "",
        targetAmount: 0,
        currentAmount: 0,
        monthlyContribution: 0,
      });
    }
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  const updateGoal = (id: string, field: string, value: number) => {
    setGoals(
      goals.map((g) =>
        g.id === id ? { ...g, [field]: value } : g
      )
    );
  };

  // Calculate total savings
  const totalSavings = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);

  // Calculate months to reach each goal
  const calculateMonthsToGoal = (goal: SavingsGoal) => {
    const remaining = goal.targetAmount - goal.currentAmount;
    if (remaining <= 0) return 0;
    if (goal.monthlyContribution <= 0) return Infinity;
    return Math.ceil(remaining / goal.monthlyContribution);
  };

  // Generate projection data for the main goal
  const projectionData = useMemo(() => {
    if (goals.length === 0) return [];

    const mainGoal = goals[0];
    const months = calculateMonthsToGoal(mainGoal);
    if (months === Infinity) return [];

    const data = [];
    let current = mainGoal.currentAmount;

    for (let i = 0; i <= Math.min(months, 24); i++) {
      data.push({
        month: `Month ${i}`,
        amount: Math.min(current, mainGoal.targetAmount),
        target: mainGoal.targetAmount,
      });
      current += mainGoal.monthlyContribution;
    }

    return data;
  }, [goals]);

  // Monthly breakdown data
  const monthlyBreakdownData = goals.map((goal) => ({
    name: goal.name.length > 20 ? goal.name.substring(0, 20) + "..." : goal.name,
    current: goal.currentAmount,
    target: goal.targetAmount,
  }));

  const pageStyle: CSSProperties = {
    minHeight: "100vh",
    background: "#e6f2ff",
    fontFamily: "var(--font-family)",
    padding: "2rem 1rem",
  };

  const pageTitleStyle: CSSProperties = {
    fontSize: "4rem",
    marginBottom: "0.5rem",
    color: "#1a2e3f",
    fontWeight: 300,
    fontFamily: "'Cormorant Garamond', serif",
  };

  const sectionHeaderStyle: React.CSSProperties = {
    fontFamily: "'Cormorant Garamond', serif",
    color: "#1a2e3f",
    fontWeight: 500,
  };

  const descriptionStyle: CSSProperties = {
    color: "#5a7a96",
    fontSize: "0.875rem",
    fontWeight: 300,
    lineHeight: 1.625,
  };

  return (
    <>
    <div style={pageStyle}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl mb-2" style={pageTitleStyle}>Savings Tracker</h1>
        <p className="text-gray-600" style={descriptionStyle}>
          Track your down payment savings and reach your homeownership goals
        </p>
      </div>

      {/* Plaid Connection Banner */}
      {!isPlaidConnected && (
        <div className="rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="mb-2 text-xs font-medium uppercase tracking-widest" style={{ color: "#5a7a96" }}>Connect Your Bank Accounts</h2>
              <p className="text-slate-700 mb-4" style={descriptionStyle}>
                Link your accounts securely with Plaid to automatically track your savings progress in real-time.
                Your data is encrypted and never shared.
              </p>
              <ul className="space-y-2 text-slate-600 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Automatic balance updates</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Track progress across multiple accounts</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Bank-level security with 256-bit encryption</span>
                </li>
              </ul>
            </div>
            <div className="hidden md:flex items-center justify-center" style={{ minWidth: 280 }}>
              <Lottie
                lottieRef={lottieRef}
                animationData={moneyAnimation}
                loop={true}
                onDOMLoaded={() => lottieRef.current?.setSpeed(0.4)}
                style={{ width: 450, height: 450, marginLeft: "-2rem", marginTop: "-3rem" }}
              />
            </div>
          </div>
          <button
            onClick={handlePlaidConnect}
            className="rounded-full px-12 py-5 text-sm font-medium tracking-[0.15em] uppercase transition-all hover:brightness-110 hover:-translate-y-1"
            style={{ background: "#1a2e3f", color: "white", letterSpacing: "0.15em", boxShadow: "0 10px 30px rgba(26,46,63,0.25)" }}
          >
            Connect with Plaid
          </button>
        </div>
      )}

      {/* Connected Accounts */}
      {isPlaidConnected && (
        <div className="rounded-xl p-6 mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl mb-1 flex items-center gap-2" style={sectionHeaderStyle}>
                <LinkIcon className="w-5 h-5 text-green-600" />
                Connected Accounts
              </h2>
              <p className="text-sm text-gray-600" style={descriptionStyle}>
                Last synced: {new Date().toLocaleTimeString()}
              </p>
            </div>
            <Button
              onClick={handleSync}
              variant="outline"
              disabled={isSyncing}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Syncing...' : 'Sync Now'}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bankAccounts.map((account) => (
              <div
                key={account.id}
                className="p-4 rounded-lg border border-gray-200"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900">{account.name}</p>
                    <p className="text-sm text-gray-500 capitalize">{account.type}</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                    Active
                  </span>
                </div>
                <p className="text-2xl text-gray-900">
                  ${account.balance.toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 border border-blue-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-medium">Total Available for Down Payment:</span>{" "}
              ${totalBankBalance.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="group relative rounded-3xl p-8 transition-all" style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(90,143,187,0.12)", boxShadow: "0 4px 24px rgba(90,143,187,0.08)" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <PiggyBank className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-gray-600 text-sm" style={sectionHeaderStyle}>Total Saved</span>
          </div>
          <p className="text-3xl text-gray-900">
            ${totalSavings.toLocaleString()}
          </p>
          <p className="text-sm text-gray-500 mt-1" style={descriptionStyle}>
            {isPlaidConnected ? "From connected accounts" : "Across all goals"}
          </p>
        </div>

        <div className="group relative rounded-3xl p-8 transition-all" style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(90,143,187,0.12)", boxShadow: "0 4px 24px rgba(90,143,187,0.08)" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-gray-600 text-sm" style={sectionHeaderStyle}>Total Target</span>
          </div>
          <p className="text-3xl text-gray-900">
            ${totalTarget.toLocaleString()}
          </p>
          <p className="text-sm text-gray-500 mt-1" style={descriptionStyle}>Combined goals</p>
        </div>

        <div className="group relative rounded-3xl p-8 transition-all" style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(90,143,187,0.12)", boxShadow: "0 4px 24px rgba(90,143,187,0.08)" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-gray-600 text-sm" style={sectionHeaderStyle}>Progress</span>
          </div>
          <p className="text-3xl text-gray-900">
            {totalTarget > 0 ? Math.round((totalSavings / totalTarget) * 100) : 0}%
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="h-2 rounded-full transition-all"
              style={{
                width: `${totalTarget > 0 ? (totalSavings / totalTarget) * 100 : 0}%`,
                background: "#1a2e3f"
              }}
            />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Savings Projection */}
        {projectionData.length > 0 && (
          <div className="rounded-xl p-6 border border-gray-200">
            <h2 className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#5a7a96" }}>Savings Projection</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#82b7e7"
                  strokeWidth={2}
                  name="Projected Savings"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#b3dff5"
                  strokeDasharray="5 5"
                  name="Target"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Goals Comparison */}
        {goals.length > 0 && (
          <div className="rounded-xl p-6 border border-gray-200">
            <h2 className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#5a7a96" }}>Goals Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyBreakdownData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Bar dataKey="current" fill="#82b7e7" name="Current" />
                <Bar dataKey="target" fill="#b3dff5" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Savings Goals */}
      <div className="rounded-xl p-6 mb-8">
        <h2 className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: "#5a7a96" }}>Savings Goals</h2>

        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          const monthsToGoal = calculateMonthsToGoal(goal);
          const remaining = goal.targetAmount - goal.currentAmount;

          return (
            <div
              key={goal.id}
              className="border border-gray-200 rounded-lg p-4 mb-4"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-gray-900 mb-1" style={sectionHeaderStyle}>{goal.name}</h3>
                  <p className="text-sm text-gray-600" style={descriptionStyle}>
                    ${goal.currentAmount.toLocaleString()} of $
                    {goal.targetAmount.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="text-red-600 hover:text-red-700 p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                <div
                  className="h-3 rounded-full transition-all"
                  style={{ width: `${Math.min(progress, 100)}%`, background: "#1a2e3f" }}
                />
              </div>

              {!isPlaidConnected && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <Label className="text-xs mb-1">Current Amount ($)</Label>
                    <Input
                      type="number"
                      className="bg-white/85"
                      value={goal.currentAmount}
                      onChange={(e) =>
                        updateGoal(
                          goal.id,
                          "currentAmount",
                          parseFloat(e.target.value) || 0
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label className="text-xs mb-1">Target Amount ($)</Label>
                    <Input
                      type="number"
                      className="bg-white/85"
                      value={goal.targetAmount}
                      onChange={(e) =>
                        updateGoal(
                          goal.id,
                          "targetAmount",
                          parseFloat(e.target.value) || 0
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label className="text-xs mb-1">
                      Monthly Contribution ($)
                    </Label>
                    <Input
                      type="number"
                      className="bg-white/85"
                      value={goal.monthlyContribution}
                      onChange={(e) =>
                        updateGoal(
                          goal.id,
                          "monthlyContribution",
                          parseFloat(e.target.value) || 0
                        )
                      }
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  Remaining: ${remaining.toLocaleString()}
                </span>
                <span style={descriptionStyle}>
                  {monthsToGoal === Infinity
                    ? "Set monthly contribution"
                    : monthsToGoal === 0
                    ? "Goal reached! 🎉"
                    : `${monthsToGoal} months to goal`}
                </span>
              </div>
            </div>
          );
        })}

        {/* Add New Goal Form */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 mt-4">
          <h3 className="text-gray-900 mb-3 flex items-center gap-2" style={sectionHeaderStyle}>
            <Plus className="w-5 h-5" />
            Add New Savings Goal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
            <div>
              <Label className="text-xs mb-1">Goal Name</Label>
              <Input
                type="text"
                className="bg-white/85"
                placeholder="e.g., Down Payment"
                value={newGoal.name}
                onChange={(e) =>
                  setNewGoal({ ...newGoal, name: e.target.value })
                }
              />
            </div>
            <div>
              <Label className="text-xs mb-1">Target Amount ($)</Label>
              <Input
                type="number"
                className="bg-white/85"
                placeholder="150000"
                value={newGoal.targetAmount || ""}
                onChange={(e) =>
                  setNewGoal({
                    ...newGoal,
                    targetAmount: parseFloat(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div>
              <Label className="text-xs mb-1">Current Amount ($)</Label>
              <Input
                type="number"
                className="bg-white/85"
                placeholder="50000"
                value={newGoal.currentAmount || ""}
                onChange={(e) =>
                  setNewGoal({
                    ...newGoal,
                    currentAmount: parseFloat(e.target.value) || 0,
                  })
                }
                disabled={isPlaidConnected}
              />
              {isPlaidConnected && (
                <p className="text-xs text-gray-500 mt-1">
                  Auto-filled from connected accounts
                </p>
              )}
            </div>
            <div>
              <Label className="text-xs mb-1">Monthly Contribution ($)</Label>
              <Input
                type="number"
                className="bg-white/85"
                placeholder="3000"
                value={newGoal.monthlyContribution || ""}
                onChange={(e) =>
                  setNewGoal({
                    ...newGoal,
                    monthlyContribution: parseFloat(e.target.value) || 0,
                  })
                }
              />
            </div>
          </div>
          <Button onClick={addGoal} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Goal
          </Button>
        </div>
      </div>

      {/* Tips */}
      <hr style={{ border: "none", height: "1px", background: "#0f1e2b", margin: "2rem 0" }} />
      <div className="rounded-xl p-6 border border-blue-100">
        <h2 className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: "#5a7a96" }}>Savings Tips</h2>
        <ul className="space-y-2 text-gray-700" style={descriptionStyle}>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>
              Aim for a 20% down payment to avoid PMI (Private Mortgage
              Insurance) and get better loan terms
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>
              Set up automatic transfers to your savings account each payday
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>
              Consider a high-yield savings account to earn more on your down
              payment fund
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>
              Budget for closing costs (typically 2-5% of home price) in
              addition to your down payment
            </span>
          </li>
          {isPlaidConnected && (
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span>
                Your accounts are securely connected. Data syncs automatically every 24 hours
              </span>
            </li>
          )}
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
      </div>
    </footer>
    </>
  );
}