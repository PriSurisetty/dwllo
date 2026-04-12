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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";

export function RiskAnalysis() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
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
        <a href="/roundup">RoundUp Buddy</a>
        <a href="/savings">Savings Tracker</a>
        <a href="/property-evaluation">Property Value</a>
        <a href="/login">Log In</a>
      </div>
      <nav className="dw-toolbar">
        <img src={dwlloLogo} alt="dwllo" className="dw-toolbar-logo" onClick={() => navigate("/")} />
        <button className="dw-menu-btn" onClick={() => setMenuOpen(true)}><Menu size={18} /></button>
      </nav>

      <div style={{
        minHeight: "100vh",
        background: "var(--page-bg-gradient)",
        fontFamily: "var(--font-family)",
        padding: "2rem 1rem",
        paddingTop: "80px",
      }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{
            fontSize: "4rem",
            marginBottom: "0.5rem",
            color: "#1a2e3f",
            fontWeight: 300,
            fontFamily: "'Cormorant Garamond', serif"
          }}>Risk Analysis</h1>
          <p style={{
            color: "#5a7a96",
            fontSize: "0.875rem",
            fontWeight: 300,
            lineHeight: 1.625
          }}>
            Comprehensive risk assessment for properties and your financial profile
          </p>
        </div>

      {/* Property Selector */}
      <div style={{
        marginBottom: "2rem",
        borderRadius: "18px",
        padding: "1.5rem"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <label style={{
            fontSize: "1.125rem",
            fontWeight: 500,
            lineHeight: 1.571,
            color: "#1a2e3f"
          }}>Select Property to Analyze:</label>
          <Select value={selectedPropertyId} onValueChange={setSelectedPropertyId}>
            <SelectTrigger style={{
              width: "24rem",
              border: "1px solid var(--card-border)",
              borderRadius: "12px",
              background: "white",
              fontSize: "0.875rem",
              fontWeight: 300,
              color: "#5a7a96"
            }}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {properties.map((property) => (
                <SelectItem key={property.id} value={property.id}>
                  {property.title} - ${property.price.toLocaleString()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Risk Tabs */}
      <Tabs defaultValue="property" style={{ marginBottom: "2rem" }}>
        <TabsList style={{
          display: "grid",
          width: "100%",
          gridTemplateColumns: "repeat(2, 1fr)",
          marginBottom: "2rem",
          background: "white",
          border: "1px solid var(--card-border)",
          borderRadius: "12px",
          padding: "0.25rem"
        }}>
          <TabsTrigger value="property" style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.5rem 1rem 1rem 1rem",
            borderRadius: "8px",
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "var(--text-primary)",
            background: "transparent",
            lineHeight: 1,
            letterSpacing: "0.15em",
            textTransform: "uppercase"
          }}>
            <HomeIcon style={{ width: "1rem", height: "1rem" }} />
            Property Risk Analysis
          </TabsTrigger>
          <TabsTrigger value="buyer" style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.5rem 1rem 1rem 1rem",
            borderRadius: "8px",
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "var(--text-primary)",
            background: "transparent",
            lineHeight: 1,
            letterSpacing: "0.15em",
            textTransform: "uppercase"
          }}>
            <User style={{ width: "1rem", height: "1rem" }} />
            Buyer Risk Analysis
          </TabsTrigger>
        </TabsList>

        {/* Property Risk Tab */}
        <TabsContent value="property" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {/* Property Risk Score */}
          <div style={{
            borderRadius: "18px",
            padding: "1.5rem"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "1.5rem"
            }}>
              <div>
                <h2 style={{
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                  color: "#1a2e3f",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase"
                }}>
                  Property Risk Score
                </h2>
                <p style={{
                  color: "#5a7a96",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  lineHeight: 1.625
                }}>
                  Overall assessment of this property's investment risk
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{
                  fontSize: "3rem",
                  marginBottom: "0.25rem",
                  color: propertyRisk.overallScore >= 80 ? '#0f1e2b' : 
                         propertyRisk.overallScore >= 60 ? '#f59e0b' : '#ef4444',
                  fontWeight: 700
                }}>
                  {propertyRisk.overallScore}
                </div>
                <p style={{ color: "var(--text-secondary)" }}>out of 100</p>
                <p style={{
                  fontSize: "0.875rem",
                  marginTop: "0.25rem",
                  color: "var(--text-secondary)"
                }}>
                  {propertyRisk.overallScore >= 80 ? 'Low Risk' : 
                   propertyRisk.overallScore >= 60 ? 'Medium Risk' : 'High Risk'}
                </p>
              </div>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem"
            }}>
              {/* Environmental Risks */}
              <div>
                <h3 style={{
                  color: "var(--text-primary)",
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "1.25rem",
                  fontWeight: 600
                }}>
                  <AlertTriangle style={{ width: "1.25rem", height: "1.25rem" }} />
                  Environmental Risks
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {environmentalRisks.map((risk) => (
                    <div key={risk.name}>
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "0.5rem"
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <risk.icon style={{ width: "1rem", height: "1rem", color: "var(--text-secondary)" }} />
                          <span style={{
                            fontSize: "0.875rem",
                            color: "var(--text-primary)"
                          }}>{risk.name}</span>
                        </div>
                        <span style={{
                          fontSize: "0.875rem",
                          padding: "0.25rem 0.5rem",
                          borderRadius: "0.25rem",
                          background: "white",
                          color: "#5a7a96",
                          fontWeight: 300,
                        }}>
                          {risk.level}
                        </span>
                      </div>
                      <div style={{
                        width: "100%",
                        height: "0.5rem",
                        background: "#e5e7eb",
                        borderRadius: "0.25rem",
                        overflow: "hidden"
                      }}>
                        <div style={{
                          width: `${risk.score}%`,
                          height: "100%",
                          background: "var(--accent-blue)",
                          borderRadius: "0.25rem"
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Structural & Age Factors */}
              <div>
                <h3 style={{
                  color: "var(--text-primary)",
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "1.25rem",
                  fontWeight: 600
                }}>
                  <Building style={{ width: "1.25rem", height: "1.25rem" }} />
                  Property Condition
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>Property Age</span>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>{propertyRisk.age} years</span>
                    </div>
                    <div style={{
                      width: "100%",
                      height: "0.5rem",
                      background: "#e5e7eb",
                      borderRadius: "0.25rem",
                      overflow: "hidden"
                    }}>
                      <div style={{
                        width: `${propertyRisk.ageScore}%`,
                        height: "100%",
                        background: "var(--accent-blue)",
                        borderRadius: "0.25rem"
                      }} />
                    </div>
                    <p style={{
                      fontSize: "0.75rem",
                      color: "var(--text-secondary)",
                      marginTop: "0.25rem"
                    }}>
                      {propertyRisk.age < 10 ? "New construction - minimal maintenance" :
                       propertyRisk.age < 30 ? "Modern home - moderate maintenance" :
                       "Older home - may need significant updates"}
                    </p>
                  </div>

                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>Market Position</span>
                      <span style={{
                        fontSize: "0.875rem",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "0.25rem",
                        background: "white",
                        color: "#5a7a96",
                        fontWeight: 300
                      }}>
                        {selectedProperty.marketTrend}
                      </span>
                    </div>
                    <p style={{
                      fontSize: "0.75rem",
                      color: "var(--text-secondary)"
                    }}>
                      {selectedProperty.marketTrend === "Rising" ? "Values are appreciating in this area" :
                       selectedProperty.marketTrend === "Stable" ? "Market is steady" :
                       "Values may be declining"}
                    </p>
                  </div>

                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>School District</span>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>{selectedProperty.schoolRating}/10</span>
                    </div>
                    <div style={{
                      width: "100%",
                      height: "0.5rem",
                      background: "#e5e7eb",
                      borderRadius: "0.25rem",
                      overflow: "hidden"
                    }}>
                      <div style={{
                        width: `${selectedProperty.schoolRating * 10}%`,
                        height: "100%",
                        background: "var(--accent-blue)",
                        borderRadius: "0.25rem"
                      }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <hr style={{ border: "none", height: "1px", background: "#0f1e2b", margin: "2rem 0" }} />

          {/* Market Comparison */}
          <div style={{
            borderRadius: "18px",
            padding: "1.5rem"
          }}>
            <h2 style={{
              fontSize: "0.875rem",
              marginBottom: "1rem",
              color: "#1a2e3f",
              fontWeight: 500,
              letterSpacing: "0.15em",
              textTransform: "uppercase"
            }}>Market Comparison</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={marketComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="metric" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="property" fill="var(--accent-blue)" name="This Property" />
                <Bar dataKey="market" fill="#94a3b8" name="Market Average" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <hr style={{ border: "none", height: "1px", background: "#0f1e2b", margin: "2rem 0" }} />

          {/* Investment Considerations */}
          <div style={{
            background: "var(--sky-mid)",
            borderRadius: "18px",
            padding: "1.5rem",
            border: "1px solid var(--horizon)"
          }}>
            <h3 style={{
              fontSize: "0.875rem",
              marginBottom: "0.75rem",
              color: "#1a2e3f",
              fontWeight: 500,
              letterSpacing: "0.15em",
              textTransform: "uppercase"
            }}>Investment Considerations</h3>
            <ul style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              color: "#5a7a96",
              fontSize: "0.875rem",
              fontWeight: 300,
              lineHeight: 1.625
            }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <span style={{ color: "var(--accent-blue)", marginTop: "0.25rem" }}>•</span>
                <span>
                  Property is {propertyRisk.age} years old - expect {propertyRisk.age < 10 ? "minimal" : propertyRisk.age < 30 ? "moderate" : "significant"} maintenance costs
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <span style={{ color: "var(--accent-blue)", marginTop: "0.25rem" }}>•</span>
                <span>
                  {selectedProperty.floodRisk === "Low" ? "Low flood risk may result in lower insurance premiums" :
                   "Elevated flood risk may increase insurance costs"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <span style={{ color: "var(--accent-blue)", marginTop: "0.25rem" }}>•</span>
                <span>
                  {selectedProperty.marketTrend === "Rising" ? "Rising market suggests good appreciation potential" :
                   selectedProperty.marketTrend === "Stable" ? "Stable market provides predictable investment" :
                   "Declining market carries higher risk"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <span style={{ color: "var(--accent-blue)", marginTop: "0.25rem" }}>•</span>
                <span>
                  School rating of {selectedProperty.schoolRating}/10 {selectedProperty.schoolRating >= 8 ? "is excellent and attracts families" : "may affect resale value"}
                </span>
              </li>
            </ul>
          </div>
        </TabsContent>

        {/* Buyer Risk Tab */}
        <TabsContent value="buyer" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {/* Buyer Risk Score */}
          <div style={{
            borderRadius: "18px",
            padding: "1.5rem"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "1.5rem"
            }}>
              <div>
                <h2 style={{
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                  color: "#1a2e3f",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase"
                }}>
                  Your Financial Risk Score
                </h2>
                <p style={{
                  color: "#5a7a96",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  lineHeight: 1.625
                }}>
                  Assessment of your ability to afford this property
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{
                  fontSize: "3rem",
                  marginBottom: "0.25rem",
                  color: buyerRisk.overallScore >= 80 ? '#0f1e2b' : 
                         buyerRisk.overallScore >= 60 ? '#f59e0b' : '#ef4444',
                  fontWeight: 700
                }}>
                  {buyerRisk.overallScore}
                </div>
                <p style={{ color: "var(--text-secondary)" }}>out of 100</p>
                <p style={{
                  fontSize: "0.875rem",
                  marginTop: "0.25rem",
                  color: "var(--text-secondary)"
                }}>
                  {buyerRisk.overallScore >= 80 ? 'Low Risk' : 
                   buyerRisk.overallScore >= 60 ? 'Medium Risk' : 'High Risk'}
                </p>
              </div>
            </div>

            {/* Financial Health Radar */}
            <div style={{ marginBottom: "1.5rem" }}>
              <h3 style={{
                color: "var(--text-primary)",
                marginBottom: "1rem",
                fontSize: "1.25rem",
                fontWeight: 600
              }}>Financial Health Profile</h3>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={buyerRadarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="factor" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Your Score"
                    dataKey="score"
                    stroke="var(--accent-blue)"
                    fill="var(--accent-blue)"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Detailed Risk Factors */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem"
            }}>
              <div>
                <h3 style={{
                  color: "var(--text-primary)",
                  marginBottom: "1rem",
                  fontSize: "1.25rem",
                  fontWeight: 600
                }}>Financial Stability</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>Credit Risk</span>
                      <span style={{
                        fontSize: "0.875rem",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "0.25rem",
                        background: "white",
                        color: "#5a7a96",
                        fontWeight: 300
                      }}>
                        {buyerRisk.creditRisk}
                      </span>
                    </div>
                    <p style={{
                      fontSize: "0.75rem",
                      color: "var(--text-secondary)"
                    }}>
                      Credit score: {mockUserProfile.creditScore}
                    </p>
                  </div>

                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>Income Stability</span>
                      <span style={{
                        fontSize: "0.875rem",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "0.25rem",
                        background: "white",
                        color: "#5a7a96",
                        fontWeight: 300
                      }}>
                        {buyerRisk.incomeStability}
                      </span>
                    </div>
                    <p style={{
                      fontSize: "0.75rem",
                      color: "var(--text-secondary)"
                    }}>
                      {mockUserProfile.employmentYears} years employment
                    </p>
                  </div>

                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>Debt Risk</span>
                      <span style={{
                        fontSize: "0.875rem",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "0.25rem",
                        background: "white",
                        color: "#5a7a96",
                        fontWeight: 300
                      }}>
                        {buyerRisk.debtRisk}
                      </span>
                    </div>
                    <p style={{
                      fontSize: "0.75rem",
                      color: "var(--text-secondary)"
                    }}>
                      DTI: {mockUserProfile.debtToIncomeRatio?.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{
                  color: "var(--text-primary)",
                  marginBottom: "1rem",
                  fontSize: "1.25rem",
                  fontWeight: 600
                }}>Affordability Analysis</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>Down Payment</span>
                      <span style={{
                        fontSize: "0.875rem",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "0.25rem",
                        background: "white",
                        color: "#5a7a96",
                        fontWeight: 300
                      }}>
                        {buyerRisk.downPaymentAdequacy}
                      </span>
                    </div>
                    <p style={{
                      fontSize: "0.75rem",
                      color: "var(--text-secondary)"
                    }}>
                      ${mockUserProfile.downPaymentSaved.toLocaleString()} saved (
                      {((mockUserProfile.downPaymentSaved / selectedProperty.price) * 100).toFixed(1)}%)
                    </p>
                  </div>

                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>Affordability Score</span>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>
                        {buyerRisk.affordabilityScore}/100
                      </span>
                    </div>
                    <div style={{
                      width: "100%",
                      height: "0.5rem",
                      background: "#e5e7eb",
                      borderRadius: "0.25rem",
                      overflow: "hidden"
                    }}>
                      <div style={{
                        width: `${buyerRisk.affordabilityScore}%`,
                        height: "100%",
                        background: "var(--accent-blue)",
                        borderRadius: "0.25rem"
                      }} />
                    </div>
                  </div>

                  <div>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>Monthly Budget Impact</span>
                      <span style={{
                        fontSize: "0.875rem",
                        color: "var(--text-primary)"
                      }}>
                        ${Math.round(selectedProperty.price * 0.007).toLocaleString()}/mo
                      </span>
                    </div>
                    <p style={{
                      fontSize: "0.75rem",
                      color: "var(--text-secondary)"
                    }}>
                      Estimated mortgage + taxes + insurance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Personalized Recommendations */}
          <div style={{
            borderRadius: "18px",
            padding: "1.5rem",
            border: buyerRisk.overallScore >= 80 ? "1px solid #dcfce7" :
                   buyerRisk.overallScore >= 60 ? "1px solid #fef3c7" :
                   "1px solid #fee2e2",
            background: buyerRisk.overallScore >= 80 ? "#f0fdf4" :
                       buyerRisk.overallScore >= 60 ? "#fffbeb" :
                       "#fef2f2"
          }}>
            <h3 style={{
              fontSize: "1.25rem",
              marginBottom: "0.75rem",
              color: "var(--text-primary)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontWeight: 600
            }}>
              <AlertTriangle style={{ width: "1.25rem", height: "1.25rem" }} />
              Personalized Recommendations
            </h3>
            {buyerRisk.recommendations.length > 0 ? (
              <ul style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                color: "var(--text-primary)"
              }}>
                {buyerRisk.recommendations.map((rec, index) => (
                  <li key={index} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem"
                  }}>
                    <span style={{ color: "var(--accent-blue)", marginTop: "0.25rem" }}>•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "var(--text-primary)" }}>
                No specific concerns identified. You're in a strong financial position for this purchase!
              </p>
            )}
          </div>

          {/* Financial Snapshot */}
          <div style={{
            borderRadius: "18px",
            padding: "1.5rem"
          }}>
            <h3 style={{
              fontSize: "0.875rem",
              marginBottom: "1rem",
              color: "#1a2e3f",
              fontWeight: 500,
              letterSpacing: "0.15em",
              textTransform: "uppercase"
            }}>Your Financial Snapshot</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1rem"
            }}>
              <div style={{
                padding: "1rem",
                background: "#f9fafb",
                borderRadius: "0.5rem"
              }}>
                <p style={{
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.25rem"
                }}>Annual Income</p>
                <p style={{
                  fontSize: "1.25rem",
                  color: "var(--text-primary)",
                  fontWeight: 600
                }}>
                  ${mockUserProfile.annualIncome.toLocaleString()}
                </p>
              </div>
              <div style={{
                padding: "1rem",
                background: "#f9fafb",
                borderRadius: "0.5rem"
              }}>
                <p style={{
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.25rem"
                }}>Monthly Debts</p>
                <p style={{
                  fontSize: "1.25rem",
                  color: "var(--text-primary)",
                  fontWeight: 600
                }}>
                  ${mockUserProfile.monthlyDebts.toLocaleString()}
                </p>
              </div>
              <div style={{
                padding: "1rem",
                background: "#f9fafb",
                borderRadius: "0.5rem"
              }}>
                <p style={{
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.25rem"
                }}>Down Payment</p>
                <p style={{
                  fontSize: "1.25rem",
                  color: "var(--text-primary)",
                  fontWeight: 600
                }}>
                  ${mockUserProfile.downPaymentSaved.toLocaleString()}
                </p>
              </div>
              <div style={{
                padding: "1rem",
                background: "#f9fafb",
                borderRadius: "0.5rem"
              }}>
                <p style={{
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.25rem"
                }}>Credit Score</p>
                <p style={{
                  fontSize: "1.25rem",
                  color: "var(--text-primary)",
                  fontWeight: 600
                }}>
                  {mockUserProfile.creditScore}
                </p>
              </div>
            </div>
            <p style={{
              fontSize: "0.875rem",
              color: "var(--text-secondary)",
              marginTop: "1rem"
            }}>
              Note: Connect your bank account with Plaid for real-time financial data
            </p>
          </div>
        </TabsContent>
      </Tabs>
      </div>

      {/* ── FOOTER ── */}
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