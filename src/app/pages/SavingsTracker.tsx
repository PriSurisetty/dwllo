import { useState, useMemo } from "react";
import { PiggyBank, TrendingUp, Target, Plus, Trash2, Link as LinkIcon, RefreshCw } from "lucide-react";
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
import { mockUserProfile } from "../data/userProfile";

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl mb-2 text-gray-900">Savings Tracker</h1>
        <p className="text-gray-600">
          Track your down payment savings and reach your homeownership goals
        </p>
      </div>

      {/* Plaid Connection Banner */}
      {!isPlaidConnected && (
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 mb-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl mb-2">Connect Your Bank Accounts</h2>
              <p className="text-blue-100 mb-4 max-w-2xl">
                Link your accounts securely with Plaid to automatically track your savings progress in real-time.
                Your data is encrypted and never shared.
              </p>
              <ul className="space-y-2 text-blue-100 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span>
                  <span>Automatic balance updates</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span>
                  <span>Track progress across multiple accounts</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span>
                  <span>Bank-level security with 256-bit encryption</span>
                </li>
              </ul>
              <Button
                onClick={handlePlaidConnect}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                <LinkIcon className="w-4 h-4 mr-2" />
                Connect with Plaid
              </Button>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <LinkIcon className="w-16 h-16" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Connected Accounts */}
      {isPlaidConnected && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl mb-1 text-gray-900 flex items-center gap-2">
                <LinkIcon className="w-5 h-5 text-green-600" />
                Connected Accounts
              </h2>
              <p className="text-sm text-gray-600">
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
                className="p-4 bg-gray-50 rounded-lg border border-gray-200"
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

          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-medium">Total Available for Down Payment:</span>{" "}
              ${totalBankBalance.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <PiggyBank className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-gray-600 text-sm">Total Saved</span>
          </div>
          <p className="text-3xl text-gray-900">
            ${totalSavings.toLocaleString()}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {isPlaidConnected ? "From connected accounts" : "Across all goals"}
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-gray-600 text-sm">Total Target</span>
          </div>
          <p className="text-3xl text-gray-900">
            ${totalTarget.toLocaleString()}
          </p>
          <p className="text-sm text-gray-500 mt-1">Combined goals</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-gray-600 text-sm">Progress</span>
          </div>
          <p className="text-3xl text-gray-900">
            {totalTarget > 0
              ? Math.round((totalSavings / totalTarget) * 100)
              : 0}
            %
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all"
              style={{
                width: `${
                  totalTarget > 0 ? (totalSavings / totalTarget) * 100 : 0
                }%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Savings Projection */}
        {projectionData.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4 text-gray-900">Savings Projection</h2>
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
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Projected Savings"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#22c55e"
                  strokeDasharray="5 5"
                  name="Target"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Goals Comparison */}
        {goals.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4 text-gray-900">Goals Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyBreakdownData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Bar dataKey="current" fill="#3b82f6" name="Current" />
                <Bar dataKey="target" fill="#22c55e" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Savings Goals */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
        <h2 className="text-xl mb-4 text-gray-900">Your Savings Goals</h2>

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
                  <h3 className="text-gray-900 mb-1">{goal.name}</h3>
                  <p className="text-sm text-gray-600">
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
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>

              {!isPlaidConnected && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <Label className="text-xs mb-1">Current Amount ($)</Label>
                    <Input
                      type="number"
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
                <span className="text-blue-600">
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
          <h3 className="text-gray-900 mb-3 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add New Savings Goal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
            <div>
              <Label className="text-xs mb-1">Goal Name</Label>
              <Input
                type="text"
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
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
        <h2 className="text-xl mb-3 text-gray-900">Savings Tips</h2>
        <ul className="space-y-2 text-gray-700">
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
  );
}
