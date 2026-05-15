import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchListings } from "../../lib/repliers";
import { mockUserProfile } from "../data/userProfile";
import { UserCircle, CheckCircle, Edit, TrendingUp, Home as HomeIcon, DollarSign, Menu, X, Search, MapPin } from "lucide-react";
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
        @import url('https://fonts.googleapis.com/css2?family=Numans&family=Lexend+Deca:wght@100;200;300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');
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
        .dw-search-page { min-height: 100vh; padding-top: 60px; background: linear-gradient(180deg, #e8f2fb 0%, #f5f9fd 42%, #ffffff 100%); color: #1a2e3f; font-family: 'Lexend Deca', sans-serif; }
        .dw-search-main { width: min(100% - clamp(2rem, 6vw, 7rem), 1240px); margin: 0 auto; padding: clamp(2.4rem, 5.5vw, 4.75rem) 0 clamp(3rem, 6vw, 5rem); }
        .dw-hero-copy { text-align: center; max-width: 700px; margin: 0 auto clamp(1.75rem, 4vw, 3rem); }
        .dw-kicker { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.55rem 0.95rem; border-radius: 999px; background: rgba(200,223,240,0.64); border: 1px solid rgba(90,143,187,0.2); color: #3a6490; font-size: clamp(0.64rem, 1.1vw, 0.74rem); font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; }
        .dw-page-title { margin: 1rem 0 0.8rem; font-family: 'Cormorant Garamond', serif; font-size: clamp(2.7rem, 5.7vw, 4.85rem); line-height: 0.98; font-weight: 300; color: #1a2e3f; letter-spacing: 0; }
        .dw-page-title em { font-style: italic; font-weight: 300; }
        .dw-hero-copy p { max-width: 540px; margin: 0 auto; color: rgba(26,46,63,0.66); font-size: clamp(0.9rem, 1.35vw, 1rem); line-height: 1.75; font-weight: 300; }
        .dw-profile-card { position: relative; overflow: hidden; border-radius: clamp(1.1rem, 2.4vw, 1.75rem); padding: clamp(1.1rem, 2.4vw, 1.65rem); background: rgba(255,255,255,0.78); border: 1px solid rgba(150,185,214,0.35); box-shadow: 0 24px 70px rgba(58,100,144,0.13); backdrop-filter: blur(18px); }
        .dw-profile-card::before { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 18% 0%, rgba(200,223,240,0.82), transparent 36%), radial-gradient(circle at 100% 25%, rgba(90,143,187,0.18), transparent 30%); pointer-events: none; }
        .dw-card-inner { position: relative; z-index: 1; }
        .dw-profile-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 1.25rem; margin-bottom: clamp(1.4rem, 3vw, 2.2rem); }
        .dw-profile-heading { display: flex; align-items: center; gap: 0.9rem; }
        .dw-icon-tile { width: 48px; height: 48px; border-radius: 16px; display: grid; place-items: center; color: #3a6490; background: rgba(200,223,240,0.72); border: 1px solid rgba(90,143,187,0.16); flex: 0 0 auto; }
        .dw-profile-heading h2 { font-size: clamp(1.25rem, 2.3vw, 1.65rem); line-height: 1.1; font-weight: 500; color: #1a2e3f; }
        .dw-profile-heading p { margin-top: 0.25rem; color: #6b86a1; font-size: clamp(0.78rem, 1.25vw, 0.88rem); }
        .dw-edit-button { display: inline-flex; align-items: center; gap: 0.45rem; border-radius: 999px; padding: 0.72rem 1rem; color: #1a2e3f; background: rgba(255,255,255,0.66); border: 1px solid rgba(90,143,187,0.22); font-size: 0.85rem; white-space: nowrap; transition: transform 0.2s, background 0.2s; }
        .dw-edit-button:hover { transform: translateY(-1px); background: #ffffff; }
        .dw-stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(0.75rem, 1.8vw, 1rem); }
        .dw-stat { border-radius: 16px; padding: clamp(0.85rem, 1.6vw, 1rem); background: rgba(255,255,255,0.68); border: 1px solid rgba(90,143,187,0.16); min-width: 0; }
        .dw-stat-label { display: flex; align-items: center; gap: 0.45rem; color: #6b86a1; font-size: clamp(0.68rem, 1.2vw, 0.78rem); margin-bottom: 0.45rem; }
        .dw-stat-value { color: #1a2e3f; font-size: clamp(1.05rem, 2vw, 1.35rem); line-height: 1.1; font-weight: 500; overflow-wrap: anywhere; }
        .dw-health-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(0.8rem, 1.6vw, 1.25rem); padding-top: clamp(1rem, 2.4vw, 1.45rem); margin-top: clamp(1rem, 2.4vw, 1.45rem); border-top: 1px solid rgba(90,143,187,0.18); }
        .dw-health { display: flex; align-items: center; gap: 0.8rem; min-width: 0; }
        .dw-health-mark { width: 38px; height: 38px; border-radius: 13px; display: grid; place-items: center; flex: 0 0 auto; background: #5a8fbb; color: #ffffff; }
        .dw-health p:first-child { color: #6b86a1; font-size: 0.78rem; }
        .dw-health p:last-child { color: #1a2e3f; font-size: clamp(0.88rem, 1.7vw, 1rem); font-weight: 500; }
        .dw-search-form { display: grid; grid-template-columns: 1fr auto; gap: 0.75rem; margin: clamp(1.5rem, 4vw, 2.5rem) auto clamp(2rem, 5vw, 3.2rem); max-width: 860px; }
        .dw-search-field { position: relative; }
        .dw-search-field svg { position: absolute; left: 1.1rem; top: 50%; transform: translateY(-50%); color: #5a8fbb; }
        .dw-search-input { width: 100%; min-height: 52px; border-radius: 999px; padding: 0 1.25rem 0 3.1rem; background: rgba(255,255,255,0.92); border: 1px solid rgba(90,143,187,0.2); color: #1a2e3f; box-shadow: 0 16px 45px rgba(58,100,144,0.1); outline: none; }
        .dw-search-input:focus { border-color: rgba(90,143,187,0.55); box-shadow: 0 16px 45px rgba(58,100,144,0.16), 0 0 0 4px rgba(200,223,240,0.55); }
        .dw-search-submit { min-height: 52px; border-radius: 999px; padding: 0 1.55rem; color: #ffffff; background: #1a2e3f; box-shadow: 0 14px 36px rgba(26,46,63,0.18); transition: transform 0.2s, filter 0.2s; }
        .dw-search-submit:hover { transform: translateY(-1px); filter: brightness(1.05); }
        .dw-section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 1.5rem; margin-bottom: clamp(1.25rem, 3vw, 1.8rem); }
        .dw-section-head .dw-kicker { padding: 0; background: transparent; border: 0; }
        .dw-section-head h1 { margin-top: 0.4rem; color: #1a2e3f; font-size: clamp(2rem, 4vw, 3.2rem); line-height: 1; font-family: 'Cormorant Garamond', serif; font-weight: 300; }
        .dw-section-head p { margin-top: 0.5rem; color: #6b7280; font-weight: 300; }
        .dw-property-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: clamp(1rem, 2vw, 1.5rem); }
        .dw-property-card { position: relative; overflow: hidden; border-radius: 22px; background: rgba(255,255,255,0.84); border: 1px solid rgba(90,143,187,0.16); box-shadow: 0 18px 50px rgba(58,100,144,0.12); transition: transform 0.22s, box-shadow 0.22s; }
        .dw-property-card:hover { transform: translateY(-3px); box-shadow: 0 22px 60px rgba(58,100,144,0.17); }
        .dw-property-card img { width: 100%; aspect-ratio: 1.45 / 1; object-fit: cover; display: block; }
        .dw-badge { position: absolute; top: 0.9rem; right: 0.9rem; z-index: 1; color: white; padding: 0.45rem 0.8rem; border-radius: 999px; font-size: 0.76rem; font-weight: 500; background: #1a2e3f; box-shadow: 0 10px 24px rgba(26,46,63,0.18); }
        .dw-property-body { padding: clamp(1rem, 2.2vw, 1.25rem); }
        .dw-property-body h3 { color: #1a2e3f; font-size: 1rem; line-height: 1.35; font-weight: 500; }
        .dw-price { margin-top: 0.45rem; color: #1a2e3f; font-size: clamp(1.25rem, 2.4vw, 1.55rem); font-weight: 500; }
        .dw-meta, .dw-mls { color: #6b86a1; font-size: 0.86rem; margin-top: 0.25rem; }
        .dw-why { margin-top: clamp(2rem, 5vw, 3rem); border-radius: 24px; padding: clamp(1.25rem, 3vw, 1.75rem); background: rgba(200,223,240,0.34); border: 1px solid rgba(90,143,187,0.18); }
        .dw-why h3 { color: #1a2e3f; font-size: clamp(1.15rem, 2.5vw, 1.45rem); font-weight: 500; }
        .dw-why ul { margin-top: 1rem; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.9rem 1.2rem; }
        .dw-why li { display: flex; align-items: flex-start; gap: 0.65rem; color: rgba(26,46,63,0.72); font-size: 0.9rem; line-height: 1.55; }
        .dw-why-dot { margin-top: 0.18rem; width: 20px; height: 20px; border-radius: 999px; display: grid; place-items: center; flex: 0 0 auto; background: #5a8fbb; color: #ffffff; font-size: 0.72rem; }
        .dw-empty { text-align: center; padding: clamp(2.5rem, 7vw, 4rem) 1rem; background: rgba(255,255,255,0.78); border: 1px solid rgba(90,143,187,0.16); border-radius: 24px; box-shadow: 0 18px 50px rgba(58,100,144,0.11); }
        .dw-footer { min-height: 310px; display: flex; align-items: flex-end; justify-content: center; padding: clamp(2rem, 5vw, 4rem) 2rem 2rem; background: #0f1e2b; color: #2a4060; }
        .dw-footer-inner { width: min(100%, 1280px); border-top: 1px solid #1a3048; padding-top: 2rem; text-align: center; font-size: 0.78rem; }
        @media (max-width: 900px) {
          .dw-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .dw-health-grid, .dw-why ul { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .dw-toolbar { padding: 0 0.75rem; }
          .dw-toolbar-logo { height: 88px; }
          .dw-profile-header { flex-direction: column; }
          .dw-edit-button { width: 100%; justify-content: center; }
          .dw-stats-grid { grid-template-columns: 1fr; }
          .dw-search-form { grid-template-columns: 1fr; }
          .dw-search-submit { width: 100%; }
          .dw-section-head { display: block; }
        }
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

      <main className="dw-search-page">
      <div className="dw-search-main">
        <section className="dw-hero-copy">
          <span className="dw-kicker"><MapPin size={14} /> Matched Search</span>
          <h1 className="dw-page-title">Find homes that<br /><em>fit your life</em></h1>
          <p>
            Search available properties with your financial profile in view, so every result feels closer to a confident next step.
          </p>
        </section>

      {/* FINANCIAL PROFILE CARD */}
      <div className="dw-profile-card">
        <div className="dw-card-inner">
          {/* Header row */}
          <div className="dw-profile-header">
            <div className="dw-profile-heading">
              <div className="dw-icon-tile">
                <UserCircle className="w-6 h-6" />
              </div>
              <div>
                <h2>Your Financial Profile</h2>
                <p>Based on your financial information</p>
              </div>
            </div>

            <button
              onClick={() => navigate("/fpq")}
              className="dw-edit-button"
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>

          {/* Stats tiles */}
          <div className="dw-stats-grid">
            {[
              { label: "Annual Income", value: `$${userProfile.annualIncome.toLocaleString()}`, icon: <DollarSign className="w-4 h-4" /> },
              { label: "Credit Score", value: userProfile.creditScore, icon: <TrendingUp className="w-4 h-4" /> },
              { label: "Down Payment", value: `$${userProfile.downPaymentSaved.toLocaleString()}`, icon: <HomeIcon className="w-4 h-4" /> },
              { label: "Recommended Budget", value: `$${userProfile.recommendedBudget?.toLocaleString()}`, icon: <CheckCircle className="w-4 h-4" /> },
            ].map(({ label, value, icon }) => (
              <div
                key={label}
                className="dw-stat"
              >
                <div className="dw-stat-label">
                  {icon}
                  <span>{label}</span>
                </div>
                <p className="dw-stat-value">{value}</p>
              </div>
            ))}
          </div>

          {/* Health indicators */}
          <div className="dw-health-grid">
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
              <div key={label} className="dw-health">
                <div
                  className="dw-health-mark"
                  style={{ background: color === "#22c55e" ? "#5a8fbb" : color }}
                >
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <p>{label}</p>
                  <p>
                    {value}{" "}
                    <span className="font-normal opacity-70">({badge})</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SEARCH BAR */}
      <form onSubmit={handleSearch} className="dw-search-form">
        <label className="dw-search-field">
          <Search size={20} />
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search an address, city, or MLS number..."
            className="dw-search-input"
          />
        </label>
        <button
          type="submit"
          className="dw-search-submit"
        >
          Search
        </button>
      </form>

      {/* RECOMMENDATIONS HEADER */}
      <div className="dw-section-head">
        <div>
          <div>
            <span className="dw-kicker">
              Matched for You
            </span>
          </div>
          <h1>Recommended Properties</h1>
          <p>
            {loading ? "Loading…" : `${listings.length} properties found in `}
            {!loading && <span style={{ color: "#1a2e3f", fontWeight: 400 }}>{city}</span>}
          </p>
        </div>
      </div>

      {/* PROPERTY GRID */}
      {loading ? (
        <div className="dw-empty">Loading properties…</div>
      ) : listings.length > 0 ? (
        <div className="dw-property-grid">
          {listings.map((property: any, index: number) => (
            <div
              key={property.mlsNumber}
              className="dw-property-card"
            >
              {index === 0 && (
                <div className="dw-badge">
                    Best Match
                </div>
              )}
              <img
                src={`https://cdn.repliers.io/${property.images?.[0]}`}
                alt="Property"
              />
              <div className="dw-property-body">
                <h3>
                  {property.address?.streetNumber} {property.address?.streetName}
                </h3>
                <p className="dw-price">
                  ${property.listPrice?.toLocaleString()}
                </p>
                <p className="dw-meta">
                  {property.details?.numBedrooms} bd &bull;{" "}
                  {property.details?.numBathrooms} ba &bull;{" "}
                  {property.details?.sqft?.toLocaleString()} sqft
                </p>
                <p className="dw-mls">
                  {property.class} &bull; MLS: {property.mlsNumber}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="dw-empty">
          <p style={{ color: "#1a2e3f", fontSize: "1.1rem", marginBottom: "0.35rem" }}>No properties found.</p>
          <p style={{ color: "#6b86a1", marginBottom: "1.5rem", fontSize: "0.9rem" }}>Try searching a different city.</p>
          <button
            onClick={() => navigate("/fpq")}
            className="dw-search-submit"
          >
            Update Your Profile
          </button>
        </div>
      )}

      {/* WHY THESE PROPERTIES */}
      {listings.length > 0 && !loading && (
        <div className="dw-why">
          <div>
            <div>
              <h3>Why we picked these</h3>
            </div>
            <ul>
              {[
                `Prices within your budget of $${userProfile.recommendedBudget?.toLocaleString()}`,
                `Located in your preferred area: ${city}`,
                `Match your must-haves: ${userProfile.mustHaves.join(", ")}`,
                `Monthly payments ~$${((userProfile.recommendedBudget || 0) * 0.007).toFixed(0)} keeps your DTI healthy`,
              ].map((text) => (
                <li key={text}>
                  <span className="dw-why-dot">
                    ✓
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
    <footer className="dw-footer">
      <div className="dw-footer-inner">
        © 2026 dwllo. All rights reserved.
      </div>
    </footer>
    </main>
    </>
  );
}
