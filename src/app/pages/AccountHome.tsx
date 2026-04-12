import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchListings } from "../../lib/repliers";
import { mockUserProfile } from "../data/userProfile";
import { UserCircle, CheckCircle, Edit, TrendingUp, Home as HomeIcon, DollarSign, Menu, X } from "lucide-react";
import dwlloLogo from "../assets/dwllo-logo.png";

export function Home() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasCompletedQuiz, setHasCompletedQuiz] = useState(true);
  const [userProfile] = useState(mockUserProfile);

  const handleQuizComplete = (data: any) => {
    console.log("Quiz completed with data:", data);
    setHasCompletedQuiz(true);
  };

  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState(userProfile.preferredLocation || "Austin");

  async function loadListings(searchCity: string) {
    setLoading(true);
    try {
      const data = await fetchListings(searchCity);
      setListings(data ?? []);
    } catch (err) {
      console.error(err);
      setListings([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadListings(city);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    loadListings(city);
  }

  const dtiRatio = userProfile.debtToIncomeRatio || 0;
  const downPaymentPercent = (userProfile.downPaymentSaved / (userProfile.recommendedBudget || 1)) * 100;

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
        <a href="/risk-analysis">Risk Analysis</a>
        <a href="/roundup">RoundUp Buddy</a>
        <a href="/savings">Savings Tracker</a>
        <a href="/property-evaluation">Property Value</a>
        <a href="/login">Log In</a>
      </div>
      <nav className="dw-toolbar">
        <img src={dwlloLogo} alt="dwllo" className="dw-toolbar-logo" onClick={() => navigate("/")} />
        <button className="dw-menu-btn" onClick={() => setMenuOpen(true)}><Menu size={18} /></button>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" style={{ paddingTop: "80px" }}>

      {/* FINANCIAL PROFILE CARD */}
      <div
        className="relative rounded-2xl overflow-hidden mb-10 text-white"
        style={{ background: "linear-gradient(135deg, #1a6ef5 0%, #1557cc 60%, #0f3f99 100%)" }}
      >

        <div className="relative z-10 p-6 md:p-8">
          {/* Header row */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.15)" }}
              >
                <UserCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-white leading-tight">Your Financial Profile</h2>
                <p className="text-blue-200 text-sm">Based on your financial information</p>
              </div>
            </div>

            <button
              onClick={() => navigate("/fpq")}
              className="flex items-center gap-2 text-sm font-medium text-white px-4 py-2 rounded-xl transition-all"
              style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.25)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>

          {/* Stats tiles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Annual Income", value: `$${userProfile.annualIncome.toLocaleString()}`, icon: <DollarSign className="w-4 h-4" /> },
              { label: "Credit Score", value: userProfile.creditScore, icon: <TrendingUp className="w-4 h-4" /> },
              { label: "Down Payment", value: `$${userProfile.downPaymentSaved.toLocaleString()}`, icon: <HomeIcon className="w-4 h-4" /> },
              { label: "Recommended Budget", value: `$${userProfile.recommendedBudget?.toLocaleString()}`, icon: <CheckCircle className="w-4 h-4" /> },
            ].map(({ label, value, icon }) => (
              <div
                key={label}
                className="rounded-xl p-4"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <div className="flex items-center gap-1.5 mb-1 text-blue-200">
                  {icon}
                  <span className="text-xs">{label}</span>
                </div>
                <p className="text-xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>

          {/* Health indicators */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5"
            style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}
          >
            {[
              {
                label: "Debt-to-Income",
                value: `${dtiRatio.toFixed(1)}%`,
                badge: dtiRatio < 36 ? "Excellent" : dtiRatio < 43 ? "Good" : "High",
                color: dtiRatio < 36 ? "#22c55e" : dtiRatio < 43 ? "#f59e0b" : "#ef4444",
              },
              {
                label: "Down Payment Ready",
                value: `${downPaymentPercent.toFixed(0)}%`,
                badge: downPaymentPercent >= 20 ? "No PMI" : downPaymentPercent >= 10 ? "Good" : "Low",
                color: downPaymentPercent >= 20 ? "#22c55e" : downPaymentPercent >= 10 ? "#f59e0b" : "#ef4444",
              },
              {
                label: "Employment",
                value: `${userProfile.employmentYears} years`,
                badge: "Stable",
                color: "#22c55e",
              },
            ].map(({ label, value, badge, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: color }}
                >
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-blue-200 text-xs">{label}</p>
                  <p className="text-white font-medium">
                    {value}{" "}
                    <span className="text-sm font-normal opacity-80">({badge})</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SEARCH BAR */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl text-white text-sm font-medium"
          style={{ background: "linear-gradient(135deg, #1a6ef5, #1557cc)" }}
        >
          Search
        </button>
      </form>

      {/* RECOMMENDATIONS HEADER */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium uppercase tracking-widest" style={{ color: "#f59e0b" }}>
              Matched for You
            </span>
          </div>
          <h1 className="text-3xl font-semibold text-gray-900">Recommended Properties</h1>
          <p className="text-gray-500 mt-1">
            {loading ? "Loading…" : `${listings.length} properties found in `}
            {!loading && <span className="font-medium text-gray-700">{city}</span>}
          </p>
        </div>
      </div>

      {/* PROPERTY GRID */}
      {loading ? (
        <div className="text-center py-16 text-gray-400">Loading properties…</div>
      ) : listings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((property: any, index: number) => (
            <div
              key={property.mlsNumber}
              className="relative bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              {index === 0 && (
                <div className="absolute top-3 right-3 z-10">
                  <span
                    className="text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
                    style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
                  >
                    Best Match
                  </span>
                </div>
              )}
              <img
                src={`https://cdn.repliers.io/${property.images?.[0]}`}
                alt="Property"
                className="w-full object-cover"
                style={{ height: "180px" }}
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  {property.address?.streetNumber} {property.address?.streetName}
                </h3>
                <p className="text-lg font-bold text-gray-900 mb-1">
                  ${property.listPrice?.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">
                  {property.details?.numBedrooms} bd &bull;{" "}
                  {property.details?.numBathrooms} ba &bull;{" "}
                  {property.details?.sqft?.toLocaleString()} sqft
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {property.class} &bull; MLS: {property.mlsNumber}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-lg mb-2">No properties found.</p>
          <p className="text-gray-400 mb-6 text-sm">Try searching a different city.</p>
          <button
            onClick={() => navigate("/fpq")}
            className="px-6 py-2.5 rounded-xl text-white text-sm font-medium transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #1a6ef5, #1557cc)" }}
          >
            Update Your Profile
          </button>
        </div>
      )}

      {/* WHY THESE PROPERTIES */}
      {listings.length > 0 && !loading && (
        <div
          className="mt-10 rounded-2xl p-6 relative overflow-hidden"
          style={{ background: "#f0f6ff", border: "1px solid #dbeafe" }}
        >
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Why we picked these</h3>
            </div>
            <ul className="space-y-2.5">
              {[
                `Prices within your budget of $${userProfile.recommendedBudget?.toLocaleString()}`,
                `Located in your preferred area: ${city}`,
                `Match your must-haves: ${userProfile.mustHaves.join(", ")}`,
                `Monthly payments ~$${((userProfile.recommendedBudget || 0) * 0.007).toFixed(0)} keeps your DTI healthy`,
              ].map((text) => (
                <li key={text} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs"
                    style={{ background: "#1a6ef5" }}
                  >
                    ✓
                  </span>
                  <span className="text-gray-700 text-sm">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
    </>
  );
}