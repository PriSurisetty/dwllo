import { useState } from "react";
import { properties } from "../data/properties";
import { mockUserProfile, calculateBuyerRisk } from "../data/userProfile";
import dwlloLogo from "../assets/dwllo-logo.png";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle, TrendingUp, Shield, User, Home as HomeIcon,
  Droplet, Flame, Wind, Building, Facebook, Twitter, Instagram, Linkedin,
  Menu, X,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";

export function RiskAnalysis() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"property" | "buyer">("property");
  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[0].id);
  const selectedProperty = properties.find((p) => p.id === selectedPropertyId) || properties[0];

  // Calculate buyer-specific risk for the selected property
  const buyerRisk = calculateBuyerRisk(mockUserProfile, selectedProperty.price);

  // Property risk factors (environmental, structural, etc.)
  const calculatePropertyRisk = (property: typeof selectedProperty) => {
    const age = 2026 - property.yearBuilt;
    let ageRisk = "Low";
    let ageScore = 85;
    
    if (age > 50) {
      ageRisk = "High";
      ageScore = 55;
    } else if (age > 30) {
      ageRisk = "Medium";
      ageScore = 70;
    }

    // Overall property risk score
    let propertyScore = 100;
    propertyScore -= property.crimeRate === "High" ? 30 : property.crimeRate === "Medium" ? 15 : 0;
    propertyScore -= property.floodRisk === "High" ? 25 : property.floodRisk === "Moderate" ? 12 : 0;
    propertyScore -= age > 50 ? 20 : age > 30 ? 10 : 0;
    propertyScore -= property.marketTrend === "Declining" ? 15 : 0;

    return {
      ageRisk,
      ageScore,
      age,
      overallScore: Math.round(propertyScore),
    };
  };

  const propertyRisk = calculatePropertyRisk(selectedProperty);

  // Radar chart data for buyer financial health
  const buyerRadarData = [
    {
      factor: "Credit",
      score: mockUserProfile.creditScore / 8.5, // Scale to 100
      fullMark: 100,
    },
    {
      factor: "Income",
      score: 85, // Based on stability
      fullMark: 100,
    },
    {
      factor: "Savings",
      score: buyerRisk.affordabilityScore,
      fullMark: 100,
    },
    {
      factor: "Debt Ratio",
      score: Math.max(0, 100 - (mockUserProfile.debtToIncomeRatio || 0) * 2),
      fullMark: 100,
    },
    {
      factor: "Down Payment",
      score: Math.min(100, (mockUserProfile.downPaymentSaved / selectedProperty.price) * 500),
      fullMark: 100,
    },
  ];

  // Property environmental risks
  const environmentalRisks = [
    {
      name: "Flood Risk",
      level: selectedProperty.floodRisk,
      score: selectedProperty.floodRisk === "Low" ? 90 : selectedProperty.floodRisk === "Moderate" ? 60 : 30,
      icon: Droplet,
    },
    {
      name: "Fire Risk",
      level: "Low",
      score: 85,
      icon: Flame,
    },
    {
      name: "Hurricane Risk",
      level: "Low",
      score: 95,
      icon: Wind,
    },
    {
      name: "Crime",
      level: selectedProperty.crimeRate,
      score: selectedProperty.crimeRate === "Low" ? 90 : selectedProperty.crimeRate === "Medium" ? 60 : 30,
      icon: Shield,
    },
  ];

  // Market comparison data
  const marketComparisonData = [
    { metric: "Price/SqFt", property: Math.round(selectedProperty.price / selectedProperty.sqft), market: 245 },
    { metric: "Days on Market", property: selectedProperty.daysOnMarket, market: 18 },
    { metric: "Property Tax Rate", property: selectedProperty.taxRate, market: 2.2 },
  ];


  const scoreColor = (score: number) =>
    score >= 80 ? "#22c55e" : score >= 60 ? "#f59e0b" : "#ef4444";
  const scoreBg = (score: number) =>
    score >= 80 ? "rgba(34,197,94,0.1)" : score >= 60 ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)";
  const scoreLabel = (score: number) =>
    score >= 80 ? "Low Risk" : score >= 60 ? "Medium Risk" : "High Risk";

  const card: React.CSSProperties = {
    background: "rgba(255,255,255,0.85)",
    borderRadius: "20px",
    border: "1px solid rgba(90,143,187,0.12)",
    boxShadow: "0 4px 24px rgba(90,143,187,0.08)",
    padding: "1.75rem",
  };

  const riskBadge = (level: string): React.CSSProperties => ({
    display: "inline-flex",
    alignItems: "center",
    padding: "0.2rem 0.65rem",
    borderRadius: "9999px",
    fontSize: "0.7rem",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    background: level === "Low" ? "rgba(34,197,94,0.12)" : level === "Medium" || level === "Moderate" ? "rgba(245,158,11,0.12)" : "rgba(239,68,68,0.12)",
    color: level === "Low" ? "#16a34a" : level === "Medium" || level === "Moderate" ? "#b45309" : "#dc2626",
  });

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
        .risk-bar-track { width: 100%; height: 6px; background: rgba(26,46,63,0.1); border-radius: 9999px; overflow: hidden; margin-top: 0.4rem; }
        .risk-bar-fill { height: 100%; border-radius: 9999px; background: linear-gradient(90deg, #3a7fc1, #5a9fd4); }
        .snapshot-tile { background: rgba(255,255,255,0.7); border: 1px solid rgba(90,143,187,0.12); border-radius: 14px; padding: 1rem 1.25rem; }
      `}</style>

      {/* Navbar */}
      <div className={`dw-overlay${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className={`dw-drawer${menuOpen ? " open" : ""}`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <img src={dwlloLogo} alt="dwllo" className="dw-toolbar-logo" />
          <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer" }}><X size={20} /></button>
        </div>
        <a href="/dashboard">Properties</a>
        <a href="/roundup">RoundUp Buddy</a>
        <a href="/savings">Savings Tracker</a>
        <a href="/property-evaluation">Property Value</a>
        <a href="/login">Log In</a>
      </div>
      <nav className="dw-toolbar">
        <img src={dwlloLogo} alt="dwllo" className="dw-toolbar-logo" onClick={() => navigate("/")} />
        <button className="dw-menu-btn" onClick={() => setMenuOpen(true)}><Menu size={18} /></button>
      </nav>

      {/* Page */}
      <div style={{ minHeight: "100vh", background: "#e6f2ff", fontFamily: "var(--font-family)", paddingTop: "80px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

          {/* Header */}
          <div style={{ marginBottom: "2rem" }}>
            <h1 style={{ fontSize: "4rem", fontWeight: 300, color: "#1a2e3f", fontFamily: "'Cormorant Garamond', serif", marginBottom: "0.4rem" }}>
              Risk Analysis
            </h1>
            <p style={{ color: "#5a7a96", fontSize: "0.875rem", fontWeight: 300 }}>
              Comprehensive risk assessment for properties and your financial profile
            </p>
          </div>

          {/* Property Selector */}
          <div style={{ ...card, marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <label style={{ fontSize: "0.875rem", fontWeight: 500, color: "#1a2e3f", whiteSpace: "nowrap" }}>
              Select Property to Analyze:
            </label>
            <Select value={selectedPropertyId} onValueChange={setSelectedPropertyId}>
              <SelectTrigger style={{ width: "22rem", border: "1px solid rgba(90,143,187,0.25)", borderRadius: "12px", background: "white", fontSize: "0.875rem", color: "#1a2e3f" }}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {properties.map((property) => (
                  <SelectItem key={property.id} value={property.id}>
                    {property.title} — ${property.price.toLocaleString()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Custom tab switcher */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", background: "rgba(255,255,255,0.85)", border: "1px solid rgba(90,143,187,0.15)", borderRadius: "16px", padding: "0.35rem", width: "fit-content" }}>
            {([
              { key: "property", icon: <HomeIcon style={{ width: "0.85rem", height: "0.85rem" }} />, label: "Property Risk" },
              { key: "buyer",    icon: <User    style={{ width: "0.85rem", height: "0.85rem" }} />, label: "Buyer Risk"    },
            ] as const).map(({ key, icon, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                style={{
                  display: "flex", alignItems: "center", gap: "0.45rem",
                  padding: "0.55rem 1.25rem",
                  borderRadius: "11px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase",
                  transition: "all 0.18s ease",
                  background: activeTab === key ? "#1a2e3f" : "transparent",
                  color: activeTab === key ? "white" : "#5a7a96",
                  boxShadow: activeTab === key ? "0 2px 12px rgba(26,46,63,0.2)" : "none",
                }}
              >
                {icon}{label}
              </button>
            ))}
          </div>

          <div>
            {/* ── PROPERTY RISK TAB ── */}
            {activeTab === "property" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

                {/* Score hero */}
                <div style={{ ...card, display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: "200px" }}>
                    <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "0.5rem" }}>Property Risk Score</p>
                    <p style={{ fontSize: "0.875rem", color: "#5a7a96", fontWeight: 300 }}>Overall investment risk for this property</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: scoreBg(propertyRisk.overallScore), border: `3px solid ${scoreColor(propertyRisk.overallScore)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.6rem", fontWeight: 700, color: scoreColor(propertyRisk.overallScore), lineHeight: 1 }}>{propertyRisk.overallScore}</span>
                      <span style={{ fontSize: "0.55rem", color: "#5a7a96", letterSpacing: "0.05em" }}>/ 100</span>
                    </div>
                    <div>
                      <span style={{ ...riskBadge(propertyRisk.overallScore >= 80 ? "Low" : propertyRisk.overallScore >= 60 ? "Medium" : "High") }}>
                        {scoreLabel(propertyRisk.overallScore)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Environmental + Property Condition side by side */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>

                  {/* Environmental Risks */}
                  <div style={card}>
                    <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "1.25rem" }}>
                      Environmental Risks
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                      {environmentalRisks.map((risk) => (
                        <div key={risk.name}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                              <risk.icon style={{ width: "0.9rem", height: "0.9rem", color: "#5a7a96" }} />
                              <span style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>{risk.name}</span>
                            </div>
                            <span style={riskBadge(risk.level)}>{risk.level}</span>
                          </div>
                          <div className="risk-bar-track">
                            <div className="risk-bar-fill" style={{ width: `${risk.score}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Property Condition */}
                  <div style={card}>
                    <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "1.25rem" }}>
                      Property Condition
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>Property Age</span>
                          <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1a2e3f" }}>{propertyRisk.age} yrs</span>
                        </div>
                        <div className="risk-bar-track">
                          <div className="risk-bar-fill" style={{ width: `${propertyRisk.ageScore}%` }} />
                        </div>
                        <p style={{ fontSize: "0.72rem", color: "#5a7a96", marginTop: "0.3rem" }}>
                          {propertyRisk.age < 10 ? "New — minimal maintenance expected" : propertyRisk.age < 30 ? "Modern — moderate upkeep" : "Older — may need significant updates"}
                        </p>
                      </div>
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>Market Position</span>
                          <span style={riskBadge(selectedProperty.marketTrend === "Rising" ? "Low" : selectedProperty.marketTrend === "Stable" ? "Medium" : "High")}>
                            {selectedProperty.marketTrend}
                          </span>
                        </div>
                        <p style={{ fontSize: "0.72rem", color: "#5a7a96", marginTop: "0.3rem" }}>
                          {selectedProperty.marketTrend === "Rising" ? "Values appreciating in this area" : selectedProperty.marketTrend === "Stable" ? "Steady market" : "Values may be declining"}
                        </p>
                      </div>
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>School District</span>
                          <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1a2e3f" }}>{selectedProperty.schoolRating}/10</span>
                        </div>
                        <div className="risk-bar-track">
                          <div className="risk-bar-fill" style={{ width: `${selectedProperty.schoolRating * 10}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Market Comparison */}
                <div style={card}>
                  <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "1.25rem" }}>
                    Market Comparison
                  </p>
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={marketComparisonData} barCategoryGap="35%">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(90,143,187,0.12)" />
                      <XAxis dataKey="metric" tick={{ fontSize: 11, fill: "#5a7a96" }} />
                      <YAxis tick={{ fontSize: 11, fill: "#5a7a96" }} />
                      <Tooltip formatter={(v: number) => v.toLocaleString()} />
                      <Legend />
                      <Bar dataKey="property" fill="#3a7fc1" name="This Property" radius={[6,6,0,0]} />
                      <Bar dataKey="market" fill="#b3d4ef" name="Market Average" radius={[6,6,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Investment Considerations */}
                <div style={{ ...card, background: "rgba(255,255,255,0.65)" }}>
                  <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "1rem" }}>
                    Investment Considerations
                  </p>
                  <ul style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    {[
                      `Property is ${propertyRisk.age} years old — expect ${propertyRisk.age < 10 ? "minimal" : propertyRisk.age < 30 ? "moderate" : "significant"} maintenance costs`,
                      selectedProperty.floodRisk === "Low" ? "Low flood risk may result in lower insurance premiums" : "Elevated flood risk may increase insurance costs",
                      selectedProperty.marketTrend === "Rising" ? "Rising market suggests strong appreciation potential" : selectedProperty.marketTrend === "Stable" ? "Stable market provides predictable investment" : "Declining market carries higher investment risk",
                      `School rating of ${selectedProperty.schoolRating}/10 ${selectedProperty.schoolRating >= 8 ? "— excellent, attracts families and supports resale value" : "may affect resale value"}`,
                    ].map((text, i) => (
                      <li key={i} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 300 }}>
                        <span style={{ color: "#3a7fc1", marginTop: "0.1rem", flexShrink: 0 }}>•</span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            )}

            {/* ── BUYER RISK TAB ── */}
            {activeTab === "buyer" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

                {/* Score hero */}
                <div style={{ ...card, display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: "200px" }}>
                    <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "0.5rem" }}>Your Financial Risk Score</p>
                    <p style={{ fontSize: "0.875rem", color: "#5a7a96", fontWeight: 300 }}>Your ability to afford {selectedProperty.title}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: scoreBg(buyerRisk.overallScore), border: `3px solid ${scoreColor(buyerRisk.overallScore)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.6rem", fontWeight: 700, color: scoreColor(buyerRisk.overallScore), lineHeight: 1 }}>{buyerRisk.overallScore}</span>
                      <span style={{ fontSize: "0.55rem", color: "#5a7a96", letterSpacing: "0.05em" }}>/ 100</span>
                    </div>
                    <span style={riskBadge(buyerRisk.overallScore >= 80 ? "Low" : buyerRisk.overallScore >= 60 ? "Medium" : "High")}>
                      {scoreLabel(buyerRisk.overallScore)}
                    </span>
                  </div>
                </div>

                {/* Financial Snapshot tiles */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
                  {[
                    { label: "Annual Income", value: `$${mockUserProfile.annualIncome.toLocaleString()}` },
                    { label: "Monthly Debts", value: `$${mockUserProfile.monthlyDebts.toLocaleString()}` },
                    { label: "Down Payment", value: `$${mockUserProfile.downPaymentSaved.toLocaleString()}` },
                    { label: "Credit Score", value: mockUserProfile.creditScore.toString() },
                  ].map(({ label, value }) => (
                    <div key={label} className="snapshot-tile">
                      <p style={{ fontSize: "0.7rem", color: "#5a7a96", fontWeight: 400, marginBottom: "0.35rem", letterSpacing: "0.05em" }}>{label}</p>
                      <p style={{ fontSize: "1.35rem", fontWeight: 600, color: "#1a2e3f" }}>{value}</p>
                    </div>
                  ))}
                </div>

                {/* Financial Health radar + stability side by side */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                  <div style={card}>
                    <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "1rem" }}>
                      Financial Health Profile
                    </p>
                    <ResponsiveContainer width="100%" height={280}>
                      <RadarChart data={buyerRadarData}>
                        <PolarGrid stroke="rgba(90,143,187,0.2)" />
                        <PolarAngleAxis dataKey="factor" tick={{ fontSize: 11, fill: "#5a7a96" }} />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Your Score" dataKey="score" stroke="#3a7fc1" fill="#3a7fc1" fillOpacity={0.35} />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <div style={card}>
                      <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "1rem" }}>Financial Stability</p>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                        {[
                          { label: "Credit Risk", badge: buyerRisk.creditRisk, sub: `Score: ${mockUserProfile.creditScore}` },
                          { label: "Income Stability", badge: buyerRisk.incomeStability, sub: `${mockUserProfile.employmentYears} yrs employment` },
                          { label: "Debt Risk", badge: buyerRisk.debtRisk, sub: `DTI: ${mockUserProfile.debtToIncomeRatio?.toFixed(1)}%` },
                        ].map(({ label, badge, sub }) => (
                          <div key={label}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.2rem" }}>
                              <span style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>{label}</span>
                              <span style={riskBadge(badge)}>{badge}</span>
                            </div>
                            <p style={{ fontSize: "0.72rem", color: "#5a7a96" }}>{sub}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={card}>
                      <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "1rem" }}>Affordability</p>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>Down Payment</span>
                            <span style={riskBadge(buyerRisk.downPaymentAdequacy)}>{buyerRisk.downPaymentAdequacy}</span>
                          </div>
                          <p style={{ fontSize: "0.72rem", color: "#5a7a96", marginTop: "0.2rem" }}>
                            ${mockUserProfile.downPaymentSaved.toLocaleString()} ({((mockUserProfile.downPaymentSaved / selectedProperty.price) * 100).toFixed(1)}%)
                          </p>
                        </div>
                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                            <span style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>Affordability Score</span>
                            <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1a2e3f" }}>{buyerRisk.affordabilityScore}/100</span>
                          </div>
                          <div className="risk-bar-track">
                            <div className="risk-bar-fill" style={{ width: `${buyerRisk.affordabilityScore}%` }} />
                          </div>
                        </div>
                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>Est. Monthly Payment</span>
                            <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1a2e3f" }}>${Math.round(selectedProperty.price * 0.007).toLocaleString()}/mo</span>
                          </div>
                          <p style={{ fontSize: "0.72rem", color: "#5a7a96", marginTop: "0.2rem" }}>Mortgage + taxes + insurance</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div style={{
                  ...card,
                  background: buyerRisk.overallScore >= 80 ? "rgba(34,197,94,0.07)" : buyerRisk.overallScore >= 60 ? "rgba(245,158,11,0.07)" : "rgba(239,68,68,0.07)",
                  border: `1px solid ${scoreColor(buyerRisk.overallScore)}33`,
                }}>
                  <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#5a7a96", marginBottom: "1rem" }}>
                    Personalized Recommendations
                  </p>
                  {buyerRisk.recommendations.length > 0 ? (
                    <ul style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                      {buyerRisk.recommendations.map((rec, i) => (
                        <li key={i} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 300 }}>
                          <span style={{ color: "#3a7fc1", flexShrink: 0 }}>•</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ fontSize: "0.875rem", color: "#1a2e3f" }}>
                      ✓ No concerns — you're in a strong financial position for this purchase!
                    </p>
                  )}
                </div>

              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <footer className="px-8 pt-16 pb-8" style={{ background: "#0f1e2b", color: "#7a9ab8" }}>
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
        </footer>
      </div>
    </>
  );
}